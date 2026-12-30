import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** Shared pieces for the live 3D scenes: the stage, materials, and things that build themselves. */

export const INK = 0x1b1340, PURPLE = 0x4a1f7a, GOLD = 0xd4af37, CREAM = 0xf5f0e6;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (k: number) => k * k * k * (k * (k * 6 - 15) + 10);
/** Moves towards a value at the same speed on any screen refresh rate. */
export const follow = (a: number, b: number, speed: number, dt: number) => a + (b - a) * (1 - Math.exp(-speed * dt));

export function dice(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

export const mat = (color: number, o: T.MeshStandardMaterialParameters = {}) =>
  new T.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0, ...o });
export const metal = (color: number, roughness = 0.3) => mat(color, { metalness: 1, roughness });

export function box(w: number, h: number, d: number, m: T.Material, r = 0.04) {
  const o = new T.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export function tube(r1: number, r2: number, h: number, m: T.Material, seg = 32) {
  const o = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), m);
  o.castShadow = o.receiveShadow = true;
  return o;
}
export const at = <O extends T.Object3D>(o: O, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  return o;
};

/** A flat picture made with canvas. Text uses the page's own fonts. */
export function picture(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export const pageFont = () => getComputedStyle(document.body).fontFamily;

/** A solid chat bubble with a tail. */
export function bubbleGeometry(w: number, h: number, depth: number, tail: "left" | "right") {
  const r = Math.min(h * 0.42, 0.34), x = w / 2, y = h / 2, s = new T.Shape();
  s.moveTo(-x + r, y);
  s.lineTo(x - r, y); s.quadraticCurveTo(x, y, x, y - r);
  s.lineTo(x, -y + r); s.quadraticCurveTo(x, -y, x - r, -y);
  s.lineTo(-x + r + 0.12, -y);
  s.quadraticCurveTo(-x + 0.1, -y - 0.02, -x - 0.16, -y - 0.2);
  s.quadraticCurveTo(-x + 0.02, -y + 0.02, -x, -y + r);
  s.lineTo(-x, y - r); s.quadraticCurveTo(-x, y, -x + r, y);
  const g = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.045, bevelSegments: 3, curveSegments: 8 });
  g.translate(0, 0, -depth / 2);
  if (tail === "right") g.rotateY(Math.PI);
  return g;
}

type Part = {
  o: T.Object3D; d: number;
  hp: T.Vector3; hq: T.Quaternion; hs: T.Vector3;
  fp: T.Vector3; fq: T.Quaternion; op: T.Vector3; oq: T.Quaternion;
};
const v = new T.Vector3(), q = new T.Quaternion(), Y = new T.Vector3(0, 1, 0);

/** An object made of parts. Turn `on` and every part flies in and fits; turn it off and they leave. */
export class Thing {
  root = new T.Group();
  parts: Part[] = [];
  many: { mesh: T.InstancedMesh; ghosts: T.Object3D[] }[] = [];
  b = 0;
  on = false;
  leaving = false;
  live?: (t: number, dt: number, built: number) => void;
  screen?: Screen;
  private r: () => number;

  constructor(seed: number) { this.r = dice(seed); this.root.visible = false; }

  /** Records where the part belongs. `d` is when it arrives, 0 first and 1 last. */
  add<O extends T.Object3D>(o: O, d: number, parent: T.Object3D = this.root, from?: { p?: [number, number, number]; r?: [number, number, number] }) {
    parent.add(o);
    const r = this.r, turn = () => new T.Quaternion().setFromEuler(new T.Euler((r() - 0.5) * 7, (r() - 0.5) * 7, (r() - 0.5) * 7));
    const far = () => { const a = r() * 6.28, l = 3.4 + r() * 3; return new T.Vector3(Math.cos(a) * l, Math.sin(a) * l * 0.9, r() * 4 - 1); };
    this.parts.push({
      o, d, hp: o.position.clone(), hq: o.quaternion.clone(), hs: o.scale.clone(),
      fp: from ? new T.Vector3(...(from.p ?? o.position.toArray())) : far(),
      fq: from ? new T.Quaternion().setFromEuler(new T.Euler(...(from.r ?? [o.rotation.x, o.rotation.y, o.rotation.z]))) : turn(),
      op: from ? new T.Vector3(...(from.p ?? o.position.toArray())) : far(),
      oq: from ? new T.Quaternion().setFromEuler(new T.Euler(...(from.r ?? [o.rotation.x, o.rotation.y, o.rotation.z]))) : turn(),
    });
    return o;
  }

  /** Many copies of one shape, each a part of its own, drawn in one go. */
  addMany(geo: T.BufferGeometry, m: T.Material, list: { p: [number, number, number]; s?: [number, number, number]; c?: number; d: number }[], from?: (p: [number, number, number]) => [number, number, number]) {
    const mesh = new T.InstancedMesh(geo, m, list.length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const ghosts = list.map((x, i) => {
      const g = new T.Object3D();
      g.position.set(...x.p);
      if (x.s) g.scale.set(...x.s);
      if (x.c !== undefined) mesh.setColorAt(i, new T.Color(x.c));
      this.add(g, x.d, this.root, from ? { p: from(x.p) } : undefined);
      this.root.remove(g);
      return g;
    });
    this.root.add(mesh);
    this.many.push({ mesh, ghosts });
  }

  step(t: number, dt: number) {
    if (this.on) { this.b = Math.min(1, this.b + dt / 1.7); this.leaving = false; }
    else {
      if (this.b >= 1) this.leaving = true;
      this.b = Math.max(0, this.b - dt / 0.75);
    }
    this.root.visible = this.b > 0;
    if (!this.root.visible) return;
    if (this.b < 1 || !this.still) {
      for (const p of this.parts) {
        const k = clamp((this.b - p.d * 0.55) / 0.45), e = ease(k);
        v.copy(this.leaving ? p.op : p.fp).sub(p.hp).multiplyScalar(1 - e);
        if (v.lengthSq() > 4) v.applyAxisAngle(Y, (1 - e) * 1.3);
        p.o.position.copy(p.hp).add(v);
        q.copy(this.leaving ? p.oq : p.fq).slerp(p.hq, e);
        p.o.quaternion.copy(q);
        p.o.scale.copy(p.hs).multiplyScalar(Math.max(0.0001, clamp(k * 5)));
        p.o.visible = k > 0;
      }
      for (const { mesh, ghosts } of this.many) {
        ghosts.forEach((g, i) => { g.updateMatrix(); mesh.setMatrixAt(i, g.matrix); });
        mesh.instanceMatrix.needsUpdate = true;
      }
      this.still = this.b >= 1;
    }
    if (this.b < 1) this.still = false;
    this.live?.(t, dt, this.b);
  }
  private still = false;
}

/** A film on a 3D object. It shrinks smoothly, so small text does not shimmer, and it changes only when told. */
class Film extends T.VideoTexture {
  constructor(el: HTMLVideoElement) {
    super(el);
    this.colorSpace = T.SRGBColorSpace;
    this.generateMipmaps = true;
    this.minFilter = T.LinearMipmapLinearFilter;
    this.anisotropy = 8;
    const own = this as unknown as { _requestVideoFrameCallbackId: number };
    if (own._requestVideoFrameCallbackId) el.cancelVideoFrameCallback(own._requestVideoFrameCallbackId);
  }
  update() {}
}

/** A glass screen that shows a real picture, then its film once the film is ready. */
export class Screen {
  mesh: T.Mesh<T.BufferGeometry, T.MeshBasicMaterial>;
  private name = "";
  private video?: HTMLVideoElement;
  private images = new Map<string, T.Texture>();
  private film?: Film;
  constructor(w: number, h: number, private shape = w / h, private dir = "loop") {
    this.mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: 0x0c0820, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  }
  private put(t: T.Texture, ratio: number) {
    // Fill the glass; anything extra is cut from the right or the bottom.
    const k = ratio / this.shape;
    t.repeat.set(k > 1 ? 1 / k : 1, k > 1 ? 1 : k);
    t.offset.set(0, k > 1 ? 0 : 1 - k);
    const was = this.mesh.material.map;
    this.mesh.material.map = t;
    if (was instanceof Film && was !== t) was.dispose();
    this.mesh.material.color.set(0xffffff);
    this.mesh.material.needsUpdate = true;
  }
  show(img: string, film: string | undefined, play: boolean) {
    const id = `${img}|${film}|${play}`;
    if (id === this.name) return;
    this.name = id;
    this.stop();
    const got = this.images.get(img);
    if (got) this.put(got, 1.6);
    else new T.TextureLoader().load(`/portfolio/${this.dir}/${img}.webp`, (t) => {
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = 8;
      this.images.set(img, t);
      if (this.name.startsWith(`${img}|`) && !(this.film && this.mesh.material.map === this.film)) this.put(t, 1.6);
    });
    if (!film || !play) return;
    const el = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "auto", src: `/portfolio/${this.dir}/${film}.mp4` });
    this.video = el;
    const draw = () => {
      if (this.video !== el) return;
      // Take only whole frames. The screen keeps the last good one, so a film that starts again never flashes.
      if (el.readyState >= 2 && !el.seeking && el.currentTime > 0.04 && el.videoWidth) {
        if (this.film) this.film.needsUpdate = true;
        else if (this.lit(el)) {
          this.film = new Film(el);
          this.film.needsUpdate = true;
          this.put(this.film, el.videoWidth / el.videoHeight);
        }
      }
      next();
    };
    const next = () => { if ("requestVideoFrameCallback" in el) el.requestVideoFrameCallback(draw); else setTimeout(draw, 42); };
    next();
    el.play().catch(() => {}); // Battery saver can refuse; the picture stays.
  }
  private lit(el: HTMLVideoElement) {
    const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    c.drawImage(el, 0, 0, 8, 8);
    return c.getImageData(0, 0, 8, 8).data.some((n, i) => i % 4 < 3 && n > 24);
  }
  private stop() {
    if (!this.video) return;
    this.video.pause();
    this.video.removeAttribute("src");
    this.video.load();
    this.video = undefined;
    this.film = undefined; // its last frame stays on the glass until the next picture is ready
  }
  dispose() { this.stop(); this.name = ""; }
}

export type Stage = { scene: T.Scene; camera: T.PerspectiveCamera; size: { w: number; h: number; W: number; H: number; tall: boolean }; end: () => void };

/** Canvas, lights and the drawing loop. It rests whenever the scene is off the screen. */
export function stage(canvas: HTMLCanvasElement, frame: (t: number, dt: number, s: Stage) => void): Stage {
  const phone = innerWidth < 800;
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  let sharp = Math.min(devicePixelRatio, phone ? 2.5 : 1.75);
  r.setPixelRatio(sharp);
  r.toneMapping = T.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.98;
  r.shadowMap.enabled = true;
  r.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 1, 60);
  camera.position.z = 14;
  const pm = new T.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  pm.dispose();
  const key = new T.DirectionalLight(0xfff1d6, 2.25);
  key.position.set(-4, 8, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 });
  const rim = new T.DirectionalLight(0xb48cff, 1.6);
  rim.position.set(6, 3, -6);
  scene.add(key, rim);

  const s: Stage = { scene, camera, size: { w: 1, h: 1, W: 1, H: 1, tall: true }, end };
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    r.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const H = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);
    s.size = { w, h, H, W: H * camera.aspect, tall: w / h < 1.05 };
    if (last) r.render(scene, camera); // a new size clears the picture, so draw it again at once
  };
  let raf = 0, last = 0, seen = false, slow = 0;
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  const loop = (now: number) => {
    raf = seen && !document.hidden ? requestAnimationFrame(loop) : 0;
    const gap = last ? (now - last) / 1000 : 0.016;
    last = now;
    // An older phone that cannot keep up gets a slightly softer picture instead of a slow one.
    // A phone saving its battery is held at 30 pictures a second. That is not a slow phone, so it stays sharp.
    slow = gap > (sharp > 2 ? 0.03 : 0.045) && gap < 0.4 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && sharp > 1.5) { sharp = Math.max(1.5, sharp - 0.5); r.setPixelRatio(sharp); fit(); slow = 0; }
    frame(now / 1000, Math.min(gap, 0.05), s);
    r.render(scene, camera);
  };
  const wake = () => { if (seen && !document.hidden && !raf) { last = 0; raf = requestAnimationFrame(loop); } };
  const io = new IntersectionObserver((all) => { seen = all[all.length - 1].isIntersecting; wake(); });
  io.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  function end() {
    seen = false;
    cancelAnimationFrame(raf);
    io.disconnect(); ro.disconnect();
    document.removeEventListener("visibilitychange", wake);
    scene.traverse((o) => {
      const m = o as T.Mesh;
      m.geometry?.dispose();
      for (const x of [m.material].flat()) if (x) { (x as T.MeshStandardMaterial).map?.dispose(); x.dispose(); }
    });
    r.dispose();
  }
  return s;
}

/** True when this device can draw live 3D and the visitor has not asked for less movement. */
export function canPlay() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; }
}
