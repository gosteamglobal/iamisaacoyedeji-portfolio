import * as T from "three";
import { Screen, at, box, clamp, dice, ease, follow, mat, metal, picture, stage, tube } from "./kit";
import { LEAN, makeThings } from "./things";

/**
 * The portfolio gallery: one long wall. The scroll walks you along it and stops at each frame.
 * Stop 0 is Isaac's portrait, then one stop for each work, then the empty frame.
 */
export type Work = { img: string; film?: string; tone: string };
export type Walk = { read: () => number };

export const WALLS: Record<string, number> = { ink: 0x241a55, dusk: 0x3a2c8c, purple: 0x5b2796, gold: 0xeab93a, night: 0x130d2e, cream: 0xf3ecdf };
const GAP = 12.4, EYE = 1.78, FW = 3.3, FH = FW / 1.6;

export function gallery(canvas: HTMLCanvasElement, works: Work[], portrait: string, walk: Walk) {
  const tones = ["ink", ...works.map((w) => w.tone), "ink"], N = tones.length;
  const hall = new T.Group(), below = new T.Group();
  below.scale.y = -1; // the same frames again, upside down under a polished floor
  below.position.y = -0.02;

  // walls: each room has its own colour, lit from above
  const glow = picture(512, 384, (c) => {
    c.fillStyle = "#8f8f97"; c.fillRect(0, 0, 512, 384);
    const g = c.createRadialGradient(256, 96, 10, 256, 170, 280);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.45, "#e9e6e2"); g.addColorStop(1, "rgba(143,143,151,0)");
    c.fillStyle = g; c.fillRect(0, 0, 512, 384);
  });
  const wallG = new T.PlaneGeometry(GAP, 7.2);
  tones.forEach((t, i) => {
    const w = new T.Mesh(wallG, new T.MeshStandardMaterial({ color: WALLS[t], map: glow, roughness: 0.94 }));
    w.receiveShadow = true;
    hall.add(at(w, i * GAP, 3.6, 0));
  });
  const long = (N + 2) * GAP, mid = ((N - 1) * GAP) / 2;
  const trim = mat(0x120c29, { roughness: 0.55 }), brass = metal(0xb98d3a, 0.44), dark = metal(0x1d1a26, 0.45);
  hall.add(at(box(long, 0.26, 0.09, trim, 0.02), mid, 0.13, 0.045), at(box(long, 0.05, 0.05, dark, 0.01), mid, 4.5, 1.5));

  // the floor: oak boards, polished enough to show what hangs above it
  const r = dice(17);
  const oak = picture(1024, 512, (c) => {
    for (let y = 0; y < 8; y++) {
      let x = -r() * 300;
      while (x < 1024) {
        const w = 230 + r() * 260, l = 21 + r() * 9;
        c.fillStyle = `hsl(${24 + r() * 7} 34% ${l}%)`; c.fillRect(x, y * 64, w, 64);
        for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(20,10,6,${0.05 + r() * 0.09})`; c.fillRect(x, y * 64 + r() * 62, w, 1 + r() * 2); }
        c.fillStyle = "rgba(8,4,3,.75)"; c.fillRect(x, y * 64, 2, 64);
        x += w;
      }
      c.fillStyle = "rgba(8,4,3,.75)"; c.fillRect(0, y * 64, 1024, 2);
    }
  });
  oak.wrapS = oak.wrapT = T.RepeatWrapping;
  oak.repeat.set(long / 6.5, 9 / 3.2);
  const floor = new T.Mesh(new T.PlaneGeometry(long, 9), new T.MeshStandardMaterial({ map: oak, roughness: 0.4, transparent: true, opacity: 0.84 }));
  floor.receiveShadow = true;
  hall.add(at(floor, mid, 0, 4.5, -Math.PI / 2));

  // a real frame: moulding, a dark inner slip, then the picture
  const slip = mat(0x0d0a18, { roughness: 0.7 });
  const frame = (w: number, h: number, inside: T.Object3D) => {
    // one piece of moulding with real mitred corners: a wide outer step and a thin inner lip
    const ring = (o: number, n: number, depth: number, bevel: number) => {
      const q = new T.Shape(), hole = new T.Path(), X = w / 2 + o - bevel, Y = h / 2 + o - bevel, x = w / 2 + n + bevel, y = h / 2 + n + bevel;
      q.moveTo(-X, -Y); q.lineTo(X, -Y); q.lineTo(X, Y); q.lineTo(-X, Y); q.closePath();
      hole.moveTo(-x, -y); hole.lineTo(-x, y); hole.lineTo(x, y); hole.lineTo(x, -y); hole.closePath();
      q.holes.push(hole);
      const m = new T.Mesh(new T.ExtrudeGeometry(q, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4 }), brass);
      m.castShadow = m.receiveShadow = true;
      return m;
    };
    const g = new T.Group();
    g.add(at(ring(0.17, 0.045, 0.05, 0.04), 0, 0, -0.03), at(ring(0.06, 0, 0.03, 0.014), 0, 0, -0.02),
      at(box(w + 0.02, h + 0.02, 0.05, slip, 0.01), 0, 0, -0.05), at(inside, 0, 0, 0));
    return g;
  };
  const lamp = () => {
    const g = new T.Group(), bulb = new T.Mesh(new T.CircleGeometry(0.075, 20), new T.MeshBasicMaterial({ color: 0xfff0cf }));
    g.add(at(tube(0.02, 0.02, 0.24, dark, 10), 0, 0.12, 0), at(tube(0.09, 0.1, 0.32, dark, 24), 0, -0.1, -0.06, 0.6), at(bulb, 0, -0.234, -0.155, 0.6 + Math.PI / 2));
    return g;
  };
  const hang = (i: number, g: T.Group) => {
    const twin = g.clone(); // shares the same moving picture
    below.add(at(twin, i * GAP, EYE, 0.12));
    hall.add(at(g, i * GAP, EYE, 0.12), at(lamp(), i * GAP - 0.8, 4.4, 1.5), at(lamp(), i * GAP + 0.8, 4.4, 1.5));
  };

  // stop 0: the portrait
  const face = new T.Group(), PH = 2.5, PW = 2;
  const back = new T.Mesh(new T.PlaneGeometry(PW, PH), new T.MeshBasicMaterial({ toneMapped: false, map: picture(320, 400, (c) => {
    const g = c.createRadialGradient(160, 170, 20, 160, 200, 290);
    g.addColorStop(0, "#7b4bb0"); g.addColorStop(1, "#2b1552"); c.fillStyle = g; c.fillRect(0, 0, 320, 400);
  }) }));
  const him = new T.Mesh(new T.PlaneGeometry(PW, PH), new T.MeshBasicMaterial({ transparent: true, toneMapped: false, opacity: 0 }));
  new T.TextureLoader().load(portrait, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; him.material.map = t; him.material.opacity = 1; him.material.needsUpdate = true; });
  face.add(back, at(him, 0, 0, 0.012));
  hang(0, frame(PW, PH, face));

  // the works
  const screens = works.map((_, i) => {
    const s = new Screen(FW, FH, 1.6, "wall");
    hang(i + 1, frame(FW, FH, s.mesh));
    return s;
  });

  // the last frame: a blank canvas, waiting
  const weave = picture(512, 320, (c) => {
    c.fillStyle = "#f4ecdd"; c.fillRect(0, 0, 512, 320);
    for (let i = 0; i < 512; i += 3) { c.fillStyle = `rgba(120,96,60,${0.05 + (i % 2) * 0.03})`; c.fillRect(i, 0, 1, 320); if (i < 320) c.fillRect(0, i, 512, 1); }
  });
  hang(N - 1, frame(FW, FH, new T.Mesh(new T.PlaneGeometry(FW, FH), new T.MeshStandardMaterial({ map: weave, roughness: 0.95 }))));

  // objects on stands between the rooms. Each one builds itself as you walk past.
  const all = makeThings(), stone = mat(0xe9e2d4, { roughness: 0.75 });
  const shows = [[0, 0, "gs-today"], [3, 2, "gs-port"], [4, 1, "instaflow-flow"], [N - 3, 3, "film-star"], [N - 2, 4, "prompter-app"]].map(([after, n, img]) => {
    const a = all[n as number], x = ((after as number) + 0.5) * GAP, g = new T.Group();
    g.add(at(box(1.5, 0.82, 1.1, stone, 0.03), 0, 0.41, 0));
    a.root.scale.setScalar(0.34);
    a.root.position.set(0, 1.34, 0);
    a.root.rotation.set(LEAN[n as number] * 0.6, 0, 0);
    g.add(a.root);
    hall.add(at(g, x, 0, 1.15));
    return { a, x, n: n as number, img: img as string };
  });

  // the smart bin from the robotics lessons: its lid opens when you come near
  const bin = new T.Group(), white = mat(0xf4f5f7, { roughness: 0.42, side: T.DoubleSide }), blue = mat(0x2f78c4, { roughness: 0.4 }), board = mat(0x1d5fa8, { roughness: 0.5 });
  const lid = new T.Group(), binX = 1.5 * GAP;
  lid.position.set(0, 1.03, -0.47);
  lid.add(at(tube(0.5, 0.5, 0.05, blue, 48), 0, 0, 0.47), at(box(0.2, 0.07, 0.1, blue, 0.02), 0, 0.03, 0.96));
  const pail = new T.Mesh(new T.CylinderGeometry(0.46, 0.36, 1, 48, 1, true), white);
  pail.castShadow = pail.receiveShadow = true;
  bin.add(at(pail, 0, 0.5, 0), at(tube(0.36, 0.36, 0.03, white, 48), 0, 0.02, 0), at(new T.Mesh(new T.TorusGeometry(0.465, 0.022, 12, 64), white), 0, 0.99, 0, Math.PI / 2),
    lid, at(box(0.42, 0.2, 0.03, board, 0.01), 0, 0.72, 0.455, 0.1));
  for (const q of [-0.11, 0.11]) bin.add(at(tube(0.068, 0.068, 0.09, metal(0xc9ccd4, 0.35), 24), q, 0.72, 0.5, Math.PI / 2 + 0.1), at(tube(0.05, 0.05, 0.012, mat(0x23242b, { roughness: 0.9 }), 24), q, 0.715, 0.548, Math.PI / 2 + 0.1));
  const binStand = new T.Group();
  binStand.add(at(box(1.5, 0.82, 1.1, stone, 0.03), 0, 0.41, 0), at(bin, 0, 0.82, 0, 0, -0.25));
  hall.add(at(binStand, binX, 0, 1.15));

  // somewhere to sit
  const walnut = mat(0x6a3f22, { roughness: 0.5 });
  for (const n of [2, 5, 6, 7]) {
    const g = new T.Group();
    for (const z of [-0.2, 0, 0.2]) g.add(at(box(2.3, 0.09, 0.185, walnut, 0.03), 0, 0.5, z));
    for (const q of [-0.9, 0.9]) g.add(at(box(0.06, 0.46, 0.5, dark, 0.015), q, 0.23, 0), at(box(0.09, 0.03, 0.62, dark, 0.01), q, 0.015, 0));
    hall.add(at(g, (n + 0.5) * GAP, 0, 1.5));
  }

  let p = walk.read(), was = -1, dist = 0, key: T.DirectionalLight | undefined;
  const spot = new T.SpotLight(0xfff0d2, 95, 12, 0.62, 0.85, 1.7);
  const mouse = { x: 0, y: 0 }, look = new T.Vector3();
  const st = stage(canvas, (t, dt, { camera, size: { w, h } }) => {
    p = follow(p, clamp(walk.read(), 0, N - 1), 6.5, dt);
    // rest in front of each frame, then walk to the next
    const i = Math.min(N - 2, Math.floor(p)), k = ease(clamp((p - i - 0.22) / 0.56)), x = (i + k) * GAP, go = Math.sin(k * Math.PI);
    const tall = w / h < 1.05, half = Math.tan((camera.fov * Math.PI) / 360), near = Math.round(i + k);
    const wide = near === 0 ? 2.7 : 3.9;
    // how far back to stand, so the frame fits its side of the screen
    const need = tall ? Math.max((wide / 0.95) / (2 * half * camera.aspect), 2.95 / 0.42 / (2 * half)) : Math.max((wide / 0.5) / (2 * half * camera.aspect), 3.35 / 0.86 / (2 * half));
    dist = follow(dist || need, need, 5, dt);
    const D = dist * (1 + go * (tall ? -0.18 : 0.22)), H = 2 * D * half, W = H * camera.aspect;
    const sideX = tall ? 0 : -W * 0.205 * (1 - go * 0.75), upY = tall ? -H * 0.245 * (1 - go) - 0.1 * go : -H * 0.03;
    camera.position.set(x + sideX - go * (tall ? 0.45 : 0.7) + mouse.x * 0.16, EYE + upY + Math.sin(t * 0.7) * 0.012 - mouse.y * 0.08, D);
    look.set(x + sideX + go * (tall ? 0.15 : 1.5), EYE + upY - go * (tall ? 0.7 : 0.1), 0);
    camera.lookAt(look);
    spot.position.set(x, 4.5, 3.6); spot.target.position.set(x, EYE - 0.1, 0);
    if (key) { key.position.set(x - 2.6, 7.5, 8); key.target.position.set(x, 1, 0); }

    screens.forEach((s, n) => { if (Math.abs(p - n - 1) < 1.6) s.show(works[n].img, works[n].film, near === n + 1 && go < 0.6); });
    canvas.parentElement?.toggleAttribute("data-moving", go > 0.4);
    if (near !== was) { was = near; canvas.dispatchEvent(new CustomEvent("stop", { detail: near })); }
    // draw only the rooms that can be seen
    for (const o of [...hall.children, ...below.children]) if (o.position.x !== mid) o.visible = Math.abs(o.position.x - x) < GAP * 1.6;
    lid.rotation.x = follow(lid.rotation.x, Math.abs(binX - x) < GAP * 0.3 ? -1.15 : 0, 5, dt);
    for (const { a, x: ax, n, img } of shows) {
      a.on = Math.abs(ax - x) < GAP * 0.62;
      if (a.on) a.screen?.show(img, undefined, false);
      a.root.rotation.y = Math.sin(t * 0.5 + n) * 0.22 + (x - ax) * 0.09;
      a.step(t, dt);
    }
  });
  st.scene.background = new T.Color(0x0b0719);
  st.scene.fog = new T.Fog(0x0b0719, 13, 34);
  st.scene.environmentIntensity = 0.4;
  key = st.scene.children.find((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && o.castShadow);
  if (key) { key.intensity = 1.35; st.scene.add(key.target); }
  st.scene.add(spot, spot.target, below, hall);

  const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = (e.clientY / innerHeight) * 2 - 1; } };
  addEventListener("pointermove", move);
  return {
    end() {
      removeEventListener("pointermove", move);
      screens.forEach((s) => s.dispose());
      all.forEach((a) => a.screen?.dispose());
      st.end();
    },
  };
}
