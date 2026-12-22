"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";

/**
 * What the page asks of the puppet. The page writes these every frame from the
 * scroll position; the scene eases towards them.
 */
export type Rig = {
  /** 0..1 the photographed garment (front and back planes) */
  photo: number;
  /** 0..1 how much of the bamboo cage is built */
  build: number;
  /** 0..1 the organza panels over the cage */
  organza: number;
  /** 0..1 the joints glow oxblood: "how to join the bamboo sticks???" */
  red: number;
  /** 0..1 the joints wear their black heat-shrink sleeves */
  sleeve: number;
  /** 0..1 extra white cables gather onto the bust: the top */
  cables: number;
  /** the face of the cage turned to the visitor, in eighths of a turn */
  face: number;
  /** extra turn the visitor drags in, radians */
  turn: number;
  /** where the puppet hangs: -1 left, 0 centre, 1 right (of the free half) */
  x: number;
  /** vertical shift, in puppet heights (phones lift it into the top half) */
  y: number;
  /** zoom: 1 fits the whole puppet with its strings in view */
  zoom: number;
  /** 0..1 the strings are cut and the puppet falls */
  cut: number;
  /** -1..1 the pointer, the puppeteer's hand */
  hx: number;
  hy: number;
  /** 0..1 how much of the ground is pattern paper: the strings turn from cable white to graphite */
  ink: number;
};

export const makeRig = (): Rig => ({
  photo: 1,
  build: 0,
  organza: 0,
  red: 0,
  sleeve: 0,
  cables: 0,
  face: 0,
  turn: 0,
  x: 0,
  y: 0,
  zoom: 1,
  cut: 0,
  hx: 0,
  hy: 0,
  ink: 0,
});

/* ---------- the garment, measured off the photograph ----------
   The cut-out is 500 x 680 px with the garment's axis at x = 250. One world unit is
   100 px, so the photo plane is 5 x 6.8 and every ring below sits where it sits in the
   photo. The cage is an octagon with a flat face to the front, so a ring's radius is its
   half-width in the photo divided by cos(22.5deg). */
const PX = (y: number) => 3.4 - y / 100;
const K = 1 / Math.cos(Math.PI / 8);
const SIDES = 8;
const RINGS = [
  { y: PX(285), r: 0.78 * K }, // waist, under the corset
  { y: PX(392), r: 2.12 * K }, // the widest ring, the lantern's shoulder
  { y: PX(520), r: 1.4 * K }, // a ring of the bamboo panels, low in the skirt
  { y: PX(648), r: 0.62 * K }, // the hem
];
const SHOULDERS: [number, number, number][] = [
  [-1.0, PX(215), 0.1],
  [1.0, PX(215), 0.1],
];
const HEAD: [number, number, number] = [0, PX(14), 0];
/** where the puppeteer's control bar hangs, above the top of the screen */
const CONTROL_Y = 13;

const STICK = "#8fa1b6"; // the bamboo, hand painted blue-grey
const BARE_JOINT = "#c9d3dc";
const OX = "#8b0027";
const SLEEVE = "#0c0d10";

function vertex(ring: number, k: number) {
  const a = (k / SIDES) * Math.PI * 2 + Math.PI / SIDES; // a flat face to the front
  const R = RINGS[ring];
  return new THREE.Vector3(Math.sin(a) * R.r, R.y, Math.cos(a) * R.r);
}

/** Every bamboo stick: the four rings, the ribs between them and a zigzag in the two lower tiers. */
function sticks() {
  const out: { a: THREE.Vector3; b: THREE.Vector3; order: number }[] = [];
  for (let r = 0; r < RINGS.length; r++)
    for (let k = 0; k < SIDES; k++) out.push({ a: vertex(r, k), b: vertex(r, (k + 1) % SIDES), order: r * 2 });
  for (let r = 0; r < RINGS.length - 1; r++)
    for (let k = 0; k < SIDES; k++) out.push({ a: vertex(r, k), b: vertex(r + 1, k), order: r * 2 + 1 });
  for (let r = 1; r < RINGS.length - 1; r++)
    for (let k = 0; k < SIDES; k += 2) out.push({ a: vertex(r, k), b: vertex(r + 1, k + 1), order: r * 2 + 1.5 });
  // build order: the ring at the waist first, then down the skirt, a little shuffled
  const max = Math.max(...out.map((s) => s.order));
  return out.map((s, i) => ({ ...s, t: (s.order / max) * 0.8 + ((i * 37) % 11) / 11 * 0.2 }));
}

/** The organza: each face of each tier as a soft panel that billows out a little
    between its sticks, so it reads as cloth and not as glass. */
function organza() {
  const pos: number[] = [];
  const N = 6;
  const P = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, u: number, v: number, out: THREE.Vector3) => {
    // bilinear across the quad, pushed out from the axis where it is furthest from the sticks
    const top = new THREE.Vector3().lerpVectors(a, b, u), bot = new THREE.Vector3().lerpVectors(d, c, u);
    out.lerpVectors(top, bot, v);
    const lift = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.1;
    const rad = new THREE.Vector3(out.x, 0, out.z).normalize();
    out.addScaledVector(rad, lift);
    out.y -= Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.04; // a little weight in the cloth
    return out;
  };
  const p00 = new THREE.Vector3(), p10 = new THREE.Vector3(), p11 = new THREE.Vector3(), p01 = new THREE.Vector3();
  for (let r = 0; r < RINGS.length - 1; r++)
    for (let k = 0; k < SIDES; k++) {
      const a = vertex(r, k), b = vertex(r, (k + 1) % SIDES), c = vertex(r + 1, (k + 1) % SIDES), d = vertex(r + 1, k);
      for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++) {
          P(a, b, c, d, i / N, j / N, p00);
          P(a, b, c, d, (i + 1) / N, j / N, p10);
          P(a, b, c, d, (i + 1) / N, (j + 1) / N, p11);
          P(a, b, c, d, i / N, (j + 1) / N, p01);
          pos.push(...p00.toArray(), ...p10.toArray(), ...p11.toArray(), ...p00.toArray(), ...p11.toArray(), ...p01.toArray());
        }
    }
  // a floor of cloth across the hem, so the skirt closes at the bottom
  const hem = RINGS.length - 1, mid = new THREE.Vector3(0, RINGS[hem].y - 0.06, 0);
  for (let k = 0; k < SIDES; k++) pos.push(...vertex(hem, k).toArray(), ...vertex(hem, (k + 1) % SIDES).toArray(), ...mid.toArray());
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** Where each puppet string ties on, in the garment's own space. */
function anchors() {
  const pts: THREE.Vector3[] = [new THREE.Vector3(...HEAD)];
  SHOULDERS.forEach((s) => pts.push(new THREE.Vector3(...s)));
  for (let k = 0; k < SIDES; k += 2) pts.push(vertex(1, k));
  return pts;
}

/** The cables of the top, gathered at the bust and running up out of frame. */
function cableAnchors() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 22; i++) {
    const u = i / 21;
    const side = u < 0.5 ? -1 : 1;
    const v = (u < 0.5 ? u : 1 - u) * 2; // 0 at the edge, 1 at the centre
    pts.push(new THREE.Vector3(side * (0.15 + (1 - v) * 0.85), PX(205 + v * 75 + (i % 3) * 6), 0.3 + v * 0.2));
  }
  return pts;
}

export default function PuppetCage({ rig, onReady }: { rig: React.MutableRefObject<Rig>; onReady?: (ok: boolean) => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onReady?.(false);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 200);
    scene.add(new THREE.HemisphereLight("#f4f6ff", "#2a3148", 1.6));
    const key = new THREE.DirectionalLight("#fff6ea", 2.2);
    key.position.set(4, 7, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight("#9fb4ff", 1.4);
    rim.position.set(-6, 3, -6);
    scene.add(rim);

    /* the puppet: everything that hangs from the strings */
    const puppet = new THREE.Group();
    const body = new THREE.Group(); // turns with the scroll inside the swinging puppet
    puppet.add(body);
    scene.add(puppet);

    // the photographed garment, front and back, back to back
    const loader = new THREE.TextureLoader();
    const photoMat = (src: string) => {
      const t = loader.load(src, () => (dirty = true));
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false });
    };
    const plane = new THREE.PlaneGeometry(5, 6.8);
    const front = new THREE.Mesh(plane, photoMat("/wow-media/cut-front.webp"));
    const back = new THREE.Mesh(plane, photoMat("/wow-media/cut-back.webp"));
    back.rotation.y = Math.PI;
    front.renderOrder = back.renderOrder = 3;
    // the photo is flat: it never turns edge-on. It leans a little with the turn and hands over front to back
    // at the half-way point, while the bamboo cage carries the real rotation.
    const photo = new THREE.Group();
    photo.add(front, back);
    puppet.add(photo);

    // the bamboo
    const S = sticks();
    const stickGeo = new THREE.CylinderGeometry(0.035, 0.035, 1, 7, 1);
    stickGeo.translate(0, 0.5, 0); // grows from its first end
    const stickMat = new THREE.MeshStandardMaterial({ color: STICK, roughness: 0.55, metalness: 0.05, transparent: true });
    const stickMesh = new THREE.InstancedMesh(stickGeo, stickMat, S.length);
    body.add(stickMesh);

    // a joint at every vertex: bare, then oxblood while nothing holds, then a black heat-shrink sleeve
    const J: THREE.Vector3[] = [];
    for (let r = 0; r < RINGS.length; r++) for (let k = 0; k < SIDES; k++) J.push(vertex(r, k));
    const jointGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.26, 10, 1);
    const jointMat = new THREE.MeshStandardMaterial({ color: BARE_JOINT, roughness: 0.4, transparent: true });
    const jointMesh = new THREE.InstancedMesh(jointGeo, jointMat, J.length);
    body.add(jointMesh);

    // the organza
    const orgMat = new THREE.MeshPhysicalMaterial({
      color: "#dbe6ee",
      roughness: 0.55,
      sheen: 1,
      sheenColor: new THREE.Color("#ffffff"),
      sheenRoughness: 0.4,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const org = new THREE.Mesh(organza(), orgMat);
    org.renderOrder = 2;
    body.add(org);

    // the strings: puppet strings, and the cables of the top
    const A = anchors();
    const C = cableAnchors();
    const SEG = 24; // each string is a slightly sagging curve, in enough pieces to read smooth
    const strings = new LineSegmentsGeometry();
    const cables = new LineSegmentsGeometry();
    const lineMat = (w: number, o: number) =>
      new LineMaterial({ color: "#f3f1ea", linewidth: w, transparent: true, opacity: o, worldUnits: false });
    const stringMat = lineMat(1.6, 0.95);
    const cableMat = lineMat(1.1, 0);
    const stringLines = new LineSegments2(strings, stringMat);
    const cableLines = new LineSegments2(cables, cableMat);
    stringLines.frustumCulled = cableLines.frustumCulled = false;
    scene.add(stringLines, cableLines);
    // a small knot where each string ties on, so no string just stops in the air
    const knotGeo = new THREE.SphereGeometry(0.04, 12, 8);
    const TIE_BARE = [vertex(0, 7).lerp(vertex(0, 0), 0.5), vertex(0, 6), vertex(0, 1)];
    const knotMat = new THREE.MeshBasicMaterial({ color: "#f3f1ea", transparent: true });
    const knots = new THREE.InstancedMesh(knotGeo, knotMat, A.length);
    knots.frustumCulled = false;
    knots.renderOrder = 3;
    scene.add(knots);
    const sBuf = new Float32Array(A.length * SEG * 6);
    const cBuf = new Float32Array(C.length * SEG * 6);

    /* ---------- state ---------- */
    const cur = { ...rig.current };
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const v1 = new THREE.Vector3();
    const v2 = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const colBare = new THREE.Color(BARE_JOINT), colOx = new THREE.Color(OX), colSl = new THREE.Color(SLEEVE);
    const jc = new THREE.Color();
    const cableCol = new THREE.Color("#f3f1ea"), graphite = new THREE.Color("#141a2a");
    let swing = 0, swingV = 0, sway = 0, swayV = 0, lastHx = 0;
    let w = 0, h = 0, dirty = true, raf = 0, visible = true, t0 = performance.now();

    const resize = () => {
      w = el.clientWidth;
      h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      stringMat.resolution.set(w, h);
      cableMat.resolution.set(w, h);
      dirty = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const writeString = (buf: Float32Array, i: number, a: THREE.Vector3, top: THREE.Vector3, sag: number, keep: number) => {
      // from the tie (a) up to the hand (top); keep < 1 when the string is cut: only the top part stays
      for (let s = 0; s < SEG; s++) {
        for (let e = 0; e < 2; e++) {
          const u = 1 - (1 - (s + e) / SEG) * keep; // 1 at the hand
          tmp.lerpVectors(a, top, u);
          tmp.x += Math.sin(u * Math.PI) * sag;
          buf.set([tmp.x, tmp.y, tmp.z], (i * SEG + s) * 6 + e * 3);
        }
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      const R = rig.current;
      // ease every value towards what the page asks
      const ease = reduce ? 1 : 1 - Math.pow(0.0025, dt);
      let moved = dirty;
      (Object.keys(cur) as (keyof Rig)[]).forEach((k) => {
        const d = R[k] - cur[k];
        if (Math.abs(d) > 1e-4) {
          cur[k] += k === "hx" || k === "hy" ? d * (reduce ? 1 : 1 - Math.pow(0.02, dt)) : d * ease;
          moved = true;
        } else cur[k] = R[k];
      });
      // the hand pulls; the puppet swings on a spring and settles
      if (!reduce) {
        const pull = THREE.MathUtils.clamp((cur.hx - lastHx) * 2.2, -0.12, 0.12);
        lastHx = cur.hx;
        swingV += (-swing * 26 - swingV * 3.2) * dt - pull;
        swing = THREE.MathUtils.clamp(swing + swingV * dt, -0.22, 0.22);
        swayV += ((cur.hx * 0.22 - sway) * 18 - swayV * 4) * dt;
        sway += swayV * dt;
        if (Math.abs(swingV) + Math.abs(swayV) > 1e-4) moved = true;
        // breathing: a puppet at rest is never quite still
        const breath = Math.sin(now / 1400) * 0.012;
        swing += (breath - swing) * 0.002;
        moved = true;
      }
      if (!moved) return;
      dirty = false;

      /* camera and placement */
      // never wider than the screen: on a phone the puppet is fitted by its width
      const zoom = Math.min(cur.zoom, (9.6 * camera.aspect) / 5.4);
      const visH = 9.6 / zoom;
      const dist = visH / 2 / Math.tan((camera.fov * Math.PI) / 360);
      camera.position.set(0, 0, dist);
      camera.lookAt(0, 0, 0);
      const visW = visH * camera.aspect;
      // aside, the puppet hangs over the middle of its free half; close up, it drifts further out and lets the edge crop it
      const fall = cur.cut * cur.cut * 14;
      puppet.position.set(cur.x * visW * (0.25 + 0.09 * Math.max(0, zoom - 1)), cur.y * visH - fall, 0);
      puppet.rotation.set(cur.hy * 0.05, sway * 0.6, swing + cur.cut * 0.5);
      body.rotation.y = (cur.face * Math.PI) / 4 + cur.turn;
      puppet.updateMatrixWorld(true);

      /* photo */
      const ang = Math.atan2(Math.sin(body.rotation.y), Math.cos(body.rotation.y)); // -pi..pi
      const facing = Math.cos(ang);
      const lean = Math.abs(ang) < Math.PI / 2 ? ang : ang - Math.sign(ang) * Math.PI;
      photo.rotation.y = THREE.MathUtils.clamp(lean, -0.55, 0.55) * 0.9 + (facing < 0 ? Math.PI : 0);
      (front.material as THREE.MeshBasicMaterial).opacity = cur.photo * THREE.MathUtils.smoothstep(facing, -0.05, 0.35);
      (back.material as THREE.MeshBasicMaterial).opacity = cur.photo * THREE.MathUtils.smoothstep(-facing, -0.05, 0.35);
      front.visible = back.visible = cur.photo > 0.01;
      const turning = Math.abs(Math.sin(ang)); // mid-turn the cage shows through

      /* bamboo: each stick grows from its first end, in build order */
      const fade = Math.max(1 - cur.photo, turning * 0.85); // the photo and the bare structure cross-fade: an x-ray
      stickMat.opacity = fade;
      // a fading stick must not punch holes in the photo behind it
      stickMat.depthWrite = jointMat.depthWrite = fade > 0.98;
      stickMesh.visible = jointMesh.visible = fade > 0.01;
      S.forEach((s, i) => {
        const g = THREE.MathUtils.clamp((cur.build - s.t * 0.75) / 0.25, 0, 1);
        v1.subVectors(s.b, s.a);
        const len = v1.length();
        q.setFromUnitVectors(up, v1.normalize());
        m4.compose(s.a, q, tmp.set(g > 0 ? 1 : 0, Math.max(g * len, 1e-4), g > 0 ? 1 : 0));
        stickMesh.setMatrixAt(i, m4);
      });
      stickMesh.instanceMatrix.needsUpdate = true;

      const pulse = 0.75 + Math.sin(now / 240) * 0.25;
      jointMat.opacity = fade;
      J.forEach((p, i) => {
        const g = THREE.MathUtils.clamp((cur.build - (Math.floor(i / SIDES) / RINGS.length) * 0.6) / 0.4, 0, 1);
        const sl = THREE.MathUtils.clamp(cur.sleeve * 1.6 - ((i * 7) % SIDES) / SIDES * 0.6, 0, 1); // sleeves go on one by one
        const sc = g * (1 + cur.red * 0.25 * pulse) * (1 - sl * 0.25);
        // a sleeve runs along the rib below the joint
        const below = Math.min(RINGS.length - 1, Math.floor(i / SIDES) + 1);
        v1.subVectors(vertex(below, i % SIDES), p).normalize();
        if (Math.floor(i / SIDES) === RINGS.length - 1) v1.set(0, 1, 0);
        q.setFromUnitVectors(up, v1);
        m4.compose(p, q, tmp.set(sc, sc, sc));
        jointMesh.setMatrixAt(i, m4);
        jc.copy(colBare).lerp(colOx, cur.red * (1 - sl)).lerp(colSl, sl);
        jointMesh.setColorAt(i, jc);
      });
      jointMesh.instanceMatrix.needsUpdate = true;
      if (jointMesh.instanceColor) jointMesh.instanceColor.needsUpdate = true;

      orgMat.opacity = cur.organza * 0.34 * fade;
      org.visible = orgMat.opacity > 0.003;

      /* strings: from each tie up to the control bar in the hand */
      const handX = puppet.position.x + cur.hx * 1.4;
      const keep = 1 - THREE.MathUtils.smoothstep(cur.cut, 0, 0.35); // cut strings whip up and out of sight
      A.forEach((a, i) => {
        // without the photo there is no head or shoulders: those strings move down onto the waist ring
        v1.copy(a);
        if (i < 3) v1.lerp(TIE_BARE[i], fade);
        v1.applyMatrix4(body.matrixWorld);
        const spread = (i === 0 ? 0 : i <= 2 ? (i === 1 ? -0.9 : 0.9) : [-1.6, 1.6, 0.5, -0.5][i - 3] ?? 0) * 1.1;
        v2.set(handX + spread, CONTROL_Y, v1.z * 0.3);
        // over the photo the ties come to the front of the garment, so no string vanishes behind it
        const front = cur.photo * (1 - fade);
        if (front > 0.001) v1.z = THREE.MathUtils.lerp(v1.z, Math.max(v1.z, puppet.position.z + 0.35), front);
        if (keep < 1) v1.lerp(v2, 1 - keep);
        // the bare cage needs only its four strings: the head and shoulder strings draw up out of frame
        const spare = i < 3 ? THREE.MathUtils.smoothstep(1 - cur.photo, 0.35, 0.9) : 0;
        if (spare > 0) v1.lerp(v2, spare);
        writeString(sBuf, i, v1, v2, swing * 0.4, 1);
        m4.compose(v1, q.identity(), tmp.setScalar(keep > 0.5 && spare < 0.5 ? 1 : 0));
        knots.setMatrixAt(i, m4);
      });
      knots.instanceMatrix.needsUpdate = true;
      strings.setPositions(sBuf);
      stringMat.color.copy(cableCol).lerp(graphite, cur.ink);
      knotMat.color.copy(stringMat.color);
      knotMat.opacity = keep;
      cableMat.color.copy(cableCol).lerp(graphite, cur.ink);
      stringMat.opacity = 0.95 * Math.max(0.15, 1 - cur.photo * 0) * (keep > 0.02 ? 1 : 0);

      cableMat.opacity = cur.cables * 0.85 * keep;
      cableLines.visible = cableMat.opacity > 0.01;
      if (cableLines.visible) {
        C.forEach((a, i) => {
          v1.copy(a).applyMatrix4(body.matrixWorld);
          v2.set(handX + (i / (C.length - 1) - 0.5) * 3.4, CONTROL_Y, 0);
          writeString(cBuf, i, v1, v2, Math.sin(now / 900 + i) * 0.08, 1);
        });
        cables.setPositions(cBuf);
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);
    onReady?.(true);

    const vis = () => {
      visible = document.visibilityState === "visible";
      t0 = performance.now();
    };
    document.addEventListener("visibilitychange", vis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", vis);
      renderer.dispose();
      [stickGeo, jointGeo, knotGeo, plane, strings, cables].forEach((g) => g.dispose());
      [stickMat, jointMat, knotMat, orgMat, stringMat, cableMat].forEach((m) => m.dispose());
      el.removeChild(renderer.domElement);
    };
  }, [rig, onReady]);

  return <div ref={host} className="pt-canvas" aria-hidden />;
}
