(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,95513,a=>{"use strict";let b,c;var d=a.i(43476),e=a.i(71645),f=a.i(8560),g=a.i(90072),h=g,i=g;let j=new i.VQ,k=new i.cE;class l extends i.Kx{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new i.ki([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new i.ki([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(a){let b=this.attributes.instanceStart,c=this.attributes.instanceEnd;return void 0!==b&&(b.applyMatrix4(a),c.applyMatrix4(a),b.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this}setPositions(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=this.attributes.instanceStart;if(void 0!==c&&c.count===b.length/6)c.data.array=b,c.data.needsUpdate=!0;else{let a=new i.hC(b,6,1);this.setAttribute("instanceStart",new i.Zq(a,3,0)),this.setAttribute("instanceEnd",new i.Zq(a,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(a){let b;a instanceof Float32Array?b=a:Array.isArray(a)&&(b=new Float32Array(a));let c=this.attributes.instanceColorStart;if(void 0!==c&&c.count===b.length/6)c.data.array=b,c.data.needsUpdate=!0;else{let a=new i.hC(b,6,1);this.setAttribute("instanceColorStart",new i.Zq(a,3,0)),this.setAttribute("instanceColorEnd",new i.Zq(a,3,3))}return this}fromWireframeGeometry(a){return this.setPositions(a.attributes.position.array),this}fromEdgesGeometry(a){return this.setPositions(a.attributes.position.array),this}fromMesh(a){return this.fromWireframeGeometry(new i.nw(a.geometry)),this}fromLineSegments(a){let b=a.geometry;return this.setPositions(b.attributes.position.array),this}computeBoundingBox(){null===this.boundingBox&&(this.boundingBox=new i.VQ);let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;void 0!==a&&void 0!==b&&(this.boundingBox.setFromBufferAttribute(a),j.setFromBufferAttribute(b),this.boundingBox.union(j))}computeBoundingSphere(){null===this.boundingSphere&&(this.boundingSphere=new i.L0),null===this.boundingBox&&this.computeBoundingBox();let a=this.attributes.instanceStart,b=this.attributes.instanceEnd;if(void 0!==a&&void 0!==b){let c=this.boundingSphere.center;this.boundingBox.getCenter(c);let d=0;for(let e=0,f=a.count;e<f;e++)k.fromBufferAttribute(a,e),d=Math.max(d,c.distanceToSquared(k)),k.fromBufferAttribute(b,e),d=Math.max(d,c.distanceToSquared(k));this.boundingSphere.radius=Math.sqrt(d),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}var m=g;f.O.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new m.wq},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},f._.line={uniforms:m.SP.merge([f.O.common,f.O.fog,f.O.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class n extends m.Zg{constructor(a){super({type:"LineMaterial",uniforms:m.SP.clone(f._.line.uniforms),vertexShader:f._.line.vertexShader,fragmentShader:f._.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(a)}get color(){return this.uniforms.diffuse.value}set color(a){this.uniforms.diffuse.value=a}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(a){!0===a!==this.worldUnits&&(this.needsUpdate=!0),!0===a?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(a){this.uniforms.linewidth&&(this.uniforms.linewidth.value=a)}get dashed(){return"USE_DASH"in this.defines}set dashed(a){!0===a!==this.dashed&&(this.needsUpdate=!0),!0===a?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(a){this.uniforms.dashScale.value=a}get dashSize(){return this.uniforms.dashSize.value}set dashSize(a){this.uniforms.dashSize.value=a}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(a){this.uniforms.dashOffset.value=a}get gapSize(){return this.uniforms.gapSize.value}set gapSize(a){this.uniforms.gapSize.value=a}get opacity(){return this.uniforms.opacity.value}set opacity(a){this.uniforms&&(this.uniforms.opacity.value=a)}get resolution(){return this.uniforms.resolution.value}set resolution(a){this.uniforms.resolution.value.copy(a)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(a){this.defines&&(!0===a!==this.alphaToCoverage&&(this.needsUpdate=!0),!0===a?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}let o=new h.$h,p=new h.cE,q=new h.cE,r=new h.$h,s=new h.$h,t=new h.$h,u=new h.cE,v=new h.nd,w=new h._i,x=new h.cE,y=new h.VQ,z=new h.L0,A=new h.$h;function B(a,b,d){return A.set(0,0,-b,1).applyMatrix4(a.projectionMatrix),A.multiplyScalar(1/A.w),A.x=c/d.width,A.y=c/d.height,A.applyMatrix4(a.projectionMatrixInverse),A.multiplyScalar(1/A.w),Math.abs(Math.max(A.x,A.y))}class C extends h.kE{constructor(a=new l,b=new n({color:0xffffff*Math.random()})){super(a,b),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let a=this.geometry,b=a.attributes.instanceStart,c=a.attributes.instanceEnd,d=new Float32Array(2*b.count);for(let a=0,e=0,f=b.count;a<f;a++,e+=2)p.fromBufferAttribute(b,a),q.fromBufferAttribute(c,a),d[e]=0===e?0:d[e-1],d[e+1]=d[e]+p.distanceTo(q);let e=a.attributes.instanceDistanceStart;if(void 0!==e&&e.count===b.count)e.data.array=d,e.data.needsUpdate=!0;else{let b=new h.hC(d,2,1);a.setAttribute("instanceDistanceStart",new h.Zq(b,1,0)),a.setAttribute("instanceDistanceEnd",new h.Zq(b,1,1))}return this}raycast(a,d){let e,f,g=this.material.worldUnits,i=a.camera;if(null!==i||g||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),!1===g&&(0===this.material.resolution.x||0===this.material.resolution.y))return;let j=void 0!==a.params.Line2&&a.params.Line2.threshold||0;b=a.ray;let k=this.matrixWorld,l=this.geometry,m=this.material;if(c=m.linewidth+j,null===l.boundingSphere&&l.computeBoundingSphere(),z.copy(l.boundingSphere).applyMatrix4(k),g)e=.5*c;else{let a=Math.max(i.near,z.distanceToPoint(b.origin));e=B(i,a,m.resolution)}if(z.radius+=e,!1!==b.intersectsSphere(z)){if(null===l.boundingBox&&l.computeBoundingBox(),y.copy(l.boundingBox).applyMatrix4(k),g)f=.5*c;else{let a=Math.max(i.near,y.distanceToPoint(b.origin));f=B(i,a,m.resolution)}y.expandByScalar(f),!1!==b.intersectsBox(y)&&(g?function(a,d){let e=a.matrixWorld,f=a.geometry,g=f.attributes.instanceStart,i=f.attributes.instanceEnd,j=Math.min(f.instanceCount,g.count);for(let f=0;f<j;f++){w.start.fromBufferAttribute(g,f),w.end.fromBufferAttribute(i,f),w.applyMatrix4(e);let j=new h.cE,k=new h.cE;b.distanceSqToSegment(w.start,w.end,k,j),k.distanceTo(j)<.5*c&&d.push({point:k,pointOnLine:j,distance:b.origin.distanceTo(k),object:a,face:null,faceIndex:f,uv:null,uv1:null})}}(this,d):function(a,d,e){let f=d.projectionMatrix,g=a.material.resolution,i=a.matrixWorld,j=a.geometry,k=j.attributes.instanceStart,l=j.attributes.instanceEnd,m=Math.min(j.instanceCount,k.count),n=-d.near;b.at(1,t),t.w=1,t.applyMatrix4(d.matrixWorldInverse),t.applyMatrix4(f),t.multiplyScalar(1/t.w),t.x*=g.x/2,t.y*=g.y/2,t.z=0,u.copy(t),v.multiplyMatrices(d.matrixWorldInverse,i);for(let d=0;d<m;d++){if(r.fromBufferAttribute(k,d),s.fromBufferAttribute(l,d),r.w=1,s.w=1,r.applyMatrix4(v),s.applyMatrix4(v),r.z>n&&s.z>n)continue;if(r.z>n){let a=r.z-s.z,b=(r.z-n)/a;r.lerp(s,b)}else if(s.z>n){let a=s.z-r.z,b=(s.z-n)/a;s.lerp(r,b)}r.applyMatrix4(f),s.applyMatrix4(f),r.multiplyScalar(1/r.w),s.multiplyScalar(1/s.w),r.x*=g.x/2,r.y*=g.y/2,s.x*=g.x/2,s.y*=g.y/2,w.start.copy(r),w.start.z=0,w.end.copy(s),w.end.z=0;let j=w.closestPointToPointParameter(u,!0);w.at(j,x);let m=h.rA.lerp(r.z,s.z,j),o=m>=-1&&m<=1,p=u.distanceTo(x)<.5*c;if(o&&p){w.start.fromBufferAttribute(k,d),w.end.fromBufferAttribute(l,d),w.start.applyMatrix4(i),w.end.applyMatrix4(i);let c=new h.cE,f=new h.cE;b.distanceSqToSegment(w.start,w.end,f,c),e.push({point:f,pointOnLine:c,distance:b.origin.distanceTo(f),object:a,face:null,faceIndex:d,uv:null,uv1:null})}}}(this,i,d))}}onBeforeRender(a){let b=this.material.uniforms;b&&b.resolution&&(a.getViewport(o),this.material.uniforms.resolution.value.set(o.z,o.w))}}let D=a=>3.4-a/100,E=1/Math.cos(Math.PI/8),F=[{y:D(285),r:.78*E},{y:D(392),r:2.12*E},{y:D(520),r:1.4*E},{y:D(648),r:.62*E}],G=[[-1,D(215),.1],[1,D(215),.1]],H=[0,D(14),0],I="#c9d3dc";function J(a,b){let c=b/8*Math.PI*2+Math.PI/8,d=F[a];return new g.cE(Math.sin(c)*d.r,d.y,Math.cos(c)*d.r)}a.s(["default",0,function({rig:a,onReady:b}){let c=(0,e.useRef)(null);return(0,e.useEffect)(()=>{let d,e=c.current;try{d=new f.T({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{b?.(!1);return}let h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;d.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),d.outputColorSpace=g.nj,d.toneMapping=g.c2,d.toneMappingExposure=1.05,e.appendChild(d.domElement);let i=new g.P6,j=new g.zm(26,1,.1,200);i.add(new g.VF("#f4f6ff","#2a3148",1.6));let k=new g.ya("#fff6ea",2.2);k.position.set(4,7,9),i.add(k);let m=new g.ya("#9fb4ff",1.4);m.position.set(-6,3,-6),i.add(m);let o=new g.C9,p=new g.C9;o.add(p),i.add(o);let q=new g.H5,r=a=>{let b=q.load(a,()=>au=!0);return b.colorSpace=g.nj,b.anisotropy=4,new g.p$({map:b,transparent:!0,depthWrite:!1,toneMapped:!1})},s=new g.CQ(5,6.8),t=new g.kE(s,r("/wow-media/cut-front.webp")),u=new g.kE(s,r("/wow-media/cut-back.webp"));u.rotation.y=Math.PI,t.renderOrder=u.renderOrder=3;let v=new g.C9;v.add(t,u),o.add(v);let w=function(){let a=[];for(let b=0;b<F.length;b++)for(let c=0;c<8;c++)a.push({a:J(b,c),b:J(b,(c+1)%8),order:2*b});for(let b=0;b<F.length-1;b++)for(let c=0;c<8;c++)a.push({a:J(b,c),b:J(b+1,c),order:2*b+1});for(let b=1;b<F.length-1;b++)for(let c=0;c<8;c+=2)a.push({a:J(b,c),b:J(b+1,c+1),order:2*b+1.5});let b=Math.max(...a.map(a=>a.order));return a.map((a,c)=>({...a,t:a.order/b*.8+37*c%11/11*.2}))}(),x=new g.o1(.035,.035,1,7,1);x.translate(0,.5,0);let y=new g.aV({color:"#8fa1b6",roughness:.55,metalness:.05,transparent:!0}),z=new g.YJ(x,y,w.length);p.add(z);let A=[];for(let a=0;a<F.length;a++)for(let b=0;b<8;b++)A.push(J(a,b));let B=new g.o1(.075,.075,.26,10,1),E=new g.aV({color:I,roughness:.4,transparent:!0}),K=new g.YJ(B,E,A.length);p.add(K);let L=new g.Ox({color:"#dbe6ee",roughness:.55,sheen:1,sheenColor:new g.Es("#ffffff"),sheenRoughness:.4,transparent:!0,opacity:0,side:g.Vs,depthWrite:!1}),M=new g.kE(function(){let a=[],b=(a,b,c,d,e,f,h)=>{let i=new g.cE().lerpVectors(a,b,e),j=new g.cE().lerpVectors(d,c,e);h.lerpVectors(i,j,f);let k=Math.sin(e*Math.PI)*Math.sin(f*Math.PI)*.1,l=new g.cE(h.x,0,h.z).normalize();return h.addScaledVector(l,k),h.y-=Math.sin(e*Math.PI)*Math.sin(f*Math.PI)*.04,h},c=new g.cE,d=new g.cE,e=new g.cE,f=new g.cE;for(let g=0;g<F.length-1;g++)for(let h=0;h<8;h++){let i=J(g,h),j=J(g,(h+1)%8),k=J(g+1,(h+1)%8),l=J(g+1,h);for(let g=0;g<6;g++)for(let h=0;h<6;h++)b(i,j,k,l,g/6,h/6,c),b(i,j,k,l,(g+1)/6,h/6,d),b(i,j,k,l,(g+1)/6,(h+1)/6,e),b(i,j,k,l,g/6,(h+1)/6,f),a.push(...c.toArray(),...d.toArray(),...e.toArray(),...c.toArray(),...e.toArray(),...f.toArray())}let h=F.length-1,i=new g.cE(0,F[h].y-.06,0);for(let b=0;b<8;b++)a.push(...J(h,b).toArray(),...J(h,(b+1)%8).toArray(),...i.toArray());let j=new g.ld;return j.setAttribute("position",new g.ki(a,3)),j.computeVertexNormals(),j}(),L);M.renderOrder=2,p.add(M);let N=function(){let a=[new g.cE(...H)];G.forEach(b=>a.push(new g.cE(...b)));for(let b=0;b<8;b+=2)a.push(J(1,b));return a}(),O=function(){let a=[];for(let b=0;b<22;b++){let c=b/21,d=c<.5?-1:1,e=(c<.5?c:1-c)*2;a.push(new g.cE(d*(.15+(1-e)*.85),D(205+75*e+b%3*6),.3+.2*e))}return a}(),P=new l,Q=new l,R=(a,b)=>new n({color:"#f3f1ea",linewidth:a,transparent:!0,opacity:b,worldUnits:!1}),S=R(1.6,.95),T=R(1.1,0),U=new C(P,S),V=new C(Q,T);U.frustumCulled=V.frustumCulled=!1,i.add(U,V);let W=new g.Gu(.04,12,8),X=[J(0,7).lerp(J(0,0),.5),J(0,6),J(0,1)],Y=new g.p$({color:"#f3f1ea",transparent:!0}),Z=new g.YJ(W,Y,N.length);Z.frustumCulled=!1,Z.renderOrder=3,i.add(Z);let $=new Float32Array(24*N.length*6),_=new Float32Array(24*O.length*6),aa={...a.current},ab=new g.nd,ac=new g.as,ad=new g.cE(0,1,0),ae=new g.cE,af=new g.cE,ag=new g.cE,ah=new g.Es(I),ai=new g.Es("#8b0027"),aj=new g.Es("#0c0d10"),ak=new g.Es,al=new g.Es("#f3f1ea"),am=new g.Es("#141a2a"),an=0,ao=0,ap=0,aq=0,ar=0,as=0,at=0,au=!0,av=0,aw=!0,ax=performance.now(),ay=()=>{as=e.clientWidth,at=e.clientHeight,d.setSize(as,at,!1),j.aspect=as/at,j.updateProjectionMatrix(),S.resolution.set(as,at),T.resolution.set(as,at),au=!0};ay();let az=new ResizeObserver(ay);az.observe(e);let aA=(a,b,c,d,e,f)=>{for(let g=0;g<24;g++)for(let h=0;h<2;h++){let i=1-(1-(g+h)/24)*f;ag.lerpVectors(c,d,i),ag.x+=Math.sin(i*Math.PI)*e,a.set([ag.x,ag.y,ag.z],(24*b+g)*6+3*h)}},aB=b=>{if(av=requestAnimationFrame(aB),!aw)return;let c=Math.min(.05,(b-ax)/1e3);ax=b;let e=a.current,f=h?1:1-Math.pow(.0025,c),k=au;if(Object.keys(aa).forEach(a=>{let b=e[a]-aa[a];Math.abs(b)>1e-4?(aa[a]+="hx"===a||"hy"===a?b*(h?1:1-Math.pow(.02,c)):b*f,k=!0):aa[a]=e[a]}),!h){let a=g.rA.clamp((aa.hx-ar)*2.2,-.12,.12);ar=aa.hx,ao+=(-(26*an)-3.2*ao)*c-a,an=g.rA.clamp(an+ao*c,-.22,.22),aq+=((.22*aa.hx-ap)*18-4*aq)*c,ap+=aq*c,Math.abs(ao)+Math.abs(aq)>1e-4&&(k=!0);let d=.012*Math.sin(b/1400);an+=(d-an)*.002,k=!0}if(!k)return;au=!1;let l=Math.min(aa.zoom,9.6*j.aspect/5.4),m=9.6/l,n=m/2/Math.tan(j.fov*Math.PI/360);j.position.set(0,0,n),j.lookAt(0,0,0);let q=m*j.aspect,r=aa.cut*aa.cut*14;o.position.set(aa.x*q*(.25+.09*Math.max(0,l-1)),aa.y*m-r,0),o.rotation.set(.05*aa.hy,.6*ap,an+.5*aa.cut),p.rotation.y=aa.face*Math.PI/4+aa.turn,o.updateMatrixWorld(!0);let s=Math.atan2(Math.sin(p.rotation.y),Math.cos(p.rotation.y)),x=Math.cos(s),B=Math.abs(s)<Math.PI/2?s:s-Math.sign(s)*Math.PI;v.rotation.y=.9*g.rA.clamp(B,-.55,.55)+(x<0?Math.PI:0),t.material.opacity=aa.photo*g.rA.smoothstep(x,-.05,.35),u.material.opacity=aa.photo*g.rA.smoothstep(-x,-.05,.35),t.visible=u.visible=aa.photo>.01;let C=Math.abs(Math.sin(s)),D=Math.max(1-aa.photo,.85*C);y.opacity=D,y.depthWrite=E.depthWrite=D>.98,z.visible=K.visible=D>.01,w.forEach((a,b)=>{let c=g.rA.clamp((aa.build-.75*a.t)/.25,0,1);ae.subVectors(a.b,a.a);let d=ae.length();ac.setFromUnitVectors(ad,ae.normalize()),ab.compose(a.a,ac,ag.set(+(c>0),Math.max(c*d,1e-4),+(c>0))),z.setMatrixAt(b,ab)}),z.instanceMatrix.needsUpdate=!0;let G=.75+.25*Math.sin(b/240);E.opacity=D,A.forEach((a,b)=>{let c=g.rA.clamp((aa.build-Math.floor(b/8)/F.length*.6)/.4,0,1),d=g.rA.clamp(1.6*aa.sleeve-7*b%8/8*.6,0,1),e=c*(1+.25*aa.red*G)*(1-.25*d),f=Math.min(F.length-1,Math.floor(b/8)+1);ae.subVectors(J(f,b%8),a).normalize(),Math.floor(b/8)===F.length-1&&ae.set(0,1,0),ac.setFromUnitVectors(ad,ae),ab.compose(a,ac,ag.set(e,e,e)),K.setMatrixAt(b,ab),ak.copy(ah).lerp(ai,aa.red*(1-d)).lerp(aj,d),K.setColorAt(b,ak)}),K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),L.opacity=.34*aa.organza*D,M.visible=L.opacity>.003;let H=o.position.x+1.4*aa.hx,I=1-g.rA.smoothstep(aa.cut,0,.35);N.forEach((a,b)=>{ae.copy(a),b<3&&ae.lerp(X[b],D),ae.applyMatrix4(p.matrixWorld);let c=(0===b?0:b<=2?1===b?-.9:.9:[-1.6,1.6,.5,-.5][b-3]??0)*1.1;af.set(H+c,13,.3*ae.z);let d=aa.photo*(1-D);d>.001&&(ae.z=g.rA.lerp(ae.z,Math.max(ae.z,o.position.z+.35),d)),I<1&&ae.lerp(af,1-I);let e=b<3?g.rA.smoothstep(1-aa.photo,.35,.9):0;e>0&&ae.lerp(af,e),aA($,b,ae,af,.4*an,1),ab.compose(ae,ac.identity(),ag.setScalar(+(I>.5&&e<.5))),Z.setMatrixAt(b,ab)}),Z.instanceMatrix.needsUpdate=!0,P.setPositions($),S.color.copy(al).lerp(am,aa.ink),Y.color.copy(S.color),Y.opacity=I,T.color.copy(al).lerp(am,aa.ink),S.opacity=.95*Math.max(.15,1-0*aa.photo)*(I>.02),T.opacity=.85*aa.cables*I,V.visible=T.opacity>.01,V.visible&&(O.forEach((a,c)=>{ae.copy(a).applyMatrix4(p.matrixWorld),af.set(H+(c/(O.length-1)-.5)*3.4,13,0),aA(_,c,ae,af,.08*Math.sin(b/900+c),1)}),Q.setPositions(_)),d.render(i,j)};av=requestAnimationFrame(aB),b?.(!0);let aC=()=>{aw="visible"===document.visibilityState,ax=performance.now()};return document.addEventListener("visibilitychange",aC),()=>{cancelAnimationFrame(av),az.disconnect(),document.removeEventListener("visibilitychange",aC),d.dispose(),[x,B,W,s,P,Q].forEach(a=>a.dispose()),[y,E,Y,L,S,T].forEach(a=>a.dispose()),e.removeChild(d.domElement)}},[a,b]),(0,d.jsx)("div",{ref:c,className:"pt-canvas","aria-hidden":!0})},"makeRig",0,()=>({photo:1,build:0,organza:0,red:0,sleeve:0,cables:0,face:0,turn:0,x:0,y:0,zoom:1,cut:0,hx:0,hy:0,ink:0})],95513)}]);