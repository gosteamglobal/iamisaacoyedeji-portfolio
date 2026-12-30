import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { CREAM, GOLD, PURPLE, Screen, Thing, at, box, bubbleGeometry, clamp, dice, ease, mat, metal, pageFont, picture, tube } from "./kit";

/** The five things that get built on the homepage. Each is about 4.6 wide and 3.4 tall, centred on 0. */

const dark = () => metal(0x2b2936, 0.36);
const silver = () => metal(0xb4afc0, 0.34);
const gold = () => metal(0xf3c24a, 0.3);
const glass = () => mat(0x07060d, { roughness: 0.12, metalness: 0.3 });

function laptop() {
  const a = new Thing(11), up = new T.Group();
  up.position.y = -1.15;
  a.root.add(up);
  const base = a.add(at(box(4.3, 0.17, 2.8, silver(), 0.08), 0, 0, 0.35), 0, up);
  base.add(at(box(3.86, 0.02, 1.36, mat(0x15131d, { roughness: 0.8 }), 0.01), 0, 0.085, -0.4));
  a.add(at(box(1.35, 0.02, 0.8, metal(0xc5c0cd, 0.42), 0.01), 0, 0.1, 1.12), 0.55, up);
  const keys: { p: [number, number, number]; s?: [number, number, number]; c?: number; d: number }[] = [];
  const r = dice(5);
  for (let row = 0; row < 5; row++) for (let c = 0; c < 14; c++) {
    if (row === 4 && c > 4 && c < 9) continue;
    keys.push({ p: [(c - 6.5) * 0.27, 0.125 - 1.15, -0.61 + 0 + (row - 1) * 0.25 + 0.13], c: row === 1 && c === 13 ? GOLD : 0x2c2938, d: 0.25 + r() * 0.6 });
  }
  keys.push({ p: [0, 0.125 - 1.15, -0.61 + 0.75 + 0.13], s: [4.45, 1, 1], c: 0x2c2938, d: 0.8 });
  a.addMany(new RoundedBoxGeometry(0.235, 0.06, 0.215, 2, 0.025), mat(0xffffff, { roughness: 0.6 }), keys, (p) => [p[0] * 2.2, p[1] + 5, p[2] + 2]);
  const lid = new T.Group();
  lid.position.set(0, 0.1, -1.04);
  lid.rotation.x = -0.2;
  a.add(lid, 0.42, up, { p: [0, 0.1, -1.04], r: [Math.PI / 2, 0, 0] });
  lid.add(at(box(4.3, 2.82, 0.1, silver(), 0.05), 0, 1.42, 0));
  lid.add(at(box(4.2, 2.72, 0.02, glass(), 0.01), 0, 1.42, 0.05));
  a.screen = new Screen(4.02, 2.51);
  lid.add(at(a.screen.mesh, 0, 1.44, 0.066));
  a.add(at(tube(0.08, 0.08, 3.4, dark()), 0, 0.1, -1.05, 0, 0, Math.PI / 2), 0.2, up);
  return a;
}

/** Comments go in on one side; the right replies come out of the other. */
function messages() {
  const a = new Thing(23);
  a.add(at(box(4, 2.6, 0.16, dark(), 0.14), 0, 0.1, 0), 0);
  a.add(at(box(3.86, 2.46, 0.05, glass(), 0.02), 0, 0.1, 0.075), 0.25);
  a.screen = new Screen(3.72, 2.325);
  a.add(at(a.screen.mesh, 0, 0.1, 0.105), 0.5);
  a.add(at(box(2.1, 0.1, 0.95, gold(), 0.05), 0, -1.5, 0.05), 0.35);
  a.add(at(box(0.5, 0.5, 0.1, gold(), 0.04), 0, -1.32, -0.12, -0.2), 0.45);
  const said = ["GIFT please", "How much?"], sent = ["Here you go", "Sent to you"];
  const face = (text: string, fg: string) => new T.MeshBasicMaterial({
    toneMapped: false, transparent: true,
    map: picture(384, 128, (c) => { c.fillStyle = fg; c.font = `700 56px ${pageFont()}`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 192, 66, 350); }),
  });
  const inG = bubbleGeometry(1.35, 0.5, 0.12, "left"), outG = bubbleGeometry(1.35, 0.5, 0.12, "right"), flat = new T.PlaneGeometry(1.2, 0.4);
  const cream = mat(0xffffff, { roughness: 0.35 }), green = mat(0x0b7a43, { roughness: 0.35 });
  const list = [...said, ...sent].map((text, i) => {
    const out = i > 1, g = new T.Group(), m = new T.Mesh(out ? outG : inG, out ? green : cream);
    m.castShadow = true;
    const f = new T.Mesh(flat, face(text, out ? "#ffffff" : "#1b1340"));
    f.position.z = 0.112;
    g.add(m, f);
    a.root.add(g);
    return { g, out, i: i % 2 };
  });
  a.live = (t, _dt, b) => {
    for (const { g, out, i } of list) {
      const k = (t * 0.16 + i / 2 + (out ? 0.12 : 0)) % 1, show = clamp((b - 0.75) * 4);
      const x = out ? 0.95 + ease(k) * 0.95 : -1.9 + ease(k) * 0.95, y = (out ? -0.55 - (i % 2) * 0.62 : 1.45 - (i % 2) * 0.62);
      g.position.set(x, y, 0.5 + Math.sin(k * 3.14) * 0.55);
      g.rotation.set(0, (out ? -0.25 : 0.25), Math.sin(t + i * 2) * 0.05);
      g.scale.setScalar(Math.max(0.0001, 0.86 * show * clamp(k * 7) * clamp((1 - k) * 7)));
    }
  };
  return a;
}

/** A small Nigerian city square with traffic, and the real game on its big screen. */
function city() {
  const a = new Thing(37), r = dice(91), Yb = -1.15;
  a.add(at(tube(2.55, 2.4, 0.26, mat(0x23693a, { roughness: 1 }), 64), 0, Yb, 0), 0);
  a.add(at(tube(2.6, 2.5, 0.14, gold(), 64), 0, Yb - 0.14, 0), 0.08);
  const road = mat(0x3a3a44, { roughness: 0.9 });
  const ringRoad = new T.Mesh(new T.RingGeometry(1.42, 1.92, 64), road);
  ringRoad.receiveShadow = true;
  a.add(at(ringRoad, 0, Yb + 0.137, 0, -Math.PI / 2), 0.15);
  const line = new T.Mesh(new T.RingGeometry(1.655, 1.68, 64), mat(0xffe9a8));
  a.add(at(line, 0, Yb + 0.142, 0, -Math.PI / 2), 0.2);

  const wins = picture(128, 256, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { c.fillStyle = r() > 0.4 ? "#2c4a70" : "#ffd97a"; c.fillRect(12 + x * 28, 14 + y * 30, 19, 19); }
  });
  const wall = new T.MeshStandardMaterial({ map: wins, roughness: 0.6 }), roof = mat(CREAM);
  const colours = [0xf2ede2, 0xe8b04b, 0xc65a3c, 0x8fb7d9, 0xf6d7b0, 0xb99ae0];
  for (let i = 0; i < 17; i++) {
    const ang = 0.1 + (i / 16) * (Math.PI - 0.2) + Math.PI, big = Math.sin((i / 16) * Math.PI);
    const h = 0.42 + r() * 0.45 + big * 0.35, w = 0.33 + r() * 0.09;
    const g = new T.Group(), m = new T.Mesh(new RoundedBoxGeometry(w, h, w, 2, 0.02), wall.clone());
    m.material.color.set(colours[i % 6]);
    m.castShadow = m.receiveShadow = true;
    m.position.y = h / 2;
    g.add(m, at(box(w + 0.05, 0.05, w + 0.05, roof, 0.01), 0, h, 0));
    a.add(at(g, Math.cos(ang) * 2.2, Yb + 0.13, Math.sin(ang) * 2.2, 0, -ang + Math.PI / 2), 0.25 + r() * 0.6, a.root, { p: [Math.cos(ang) * 2.2, Yb + 4.5, Math.sin(ang) * 2.2] });
  }
  // the big screen in the square
  const steel = dark();
  for (const x of [-0.95, 0.95]) a.add(at(tube(0.05, 0.05, 0.75, steel), x, Yb + 0.48, -0.42), 0.4);
  a.add(at(box(2.62, 1.68, 0.14, steel, 0.05), 0, 0.52, -0.42), 0.55);
  a.screen = new Screen(2.48, 1.55);
  a.add(at(a.screen.mesh, 0, 0.52, -0.342), 0.7);

  const trunk = mat(0x8a6240, { roughness: 0.9 }), leaf = mat(0x2f7d3d, { roughness: 0.7, side: T.DoubleSide });
  const leafG = new T.PlaneGeometry(0.15, 0.5, 2, 6);
  { const p = leafG.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 0.25; p.setXYZ(i, p.getX(i) * (1 - (y / 0.5) ** 2 * 0.85), y, (y * y) * 2.1 + Math.abs(p.getX(i)) * 0.5); } leafG.computeVertexNormals(); }
  const palms: T.Group[] = [];
  for (const [ang, d] of [[0.12, 2.2], [0.62, 2.22], [2.52, 2.22], [3.02, 2.2], [0.5, 1.12], [2.64, 1.12]] as const) {
    const g = new T.Group(), top = new T.Group();
    g.add(at(tube(0.025, 0.045, 0.78, trunk, 8), 0, 0.39, 0));
    top.position.y = 0.78;
    for (let k = 0; k < 11; k++) { const s = new T.Group(), l = new T.Mesh(leafG, leaf); l.castShadow = true; l.rotation.x = 0.75 + (k % 2) * 0.4; s.rotation.y = (k / 11) * 6.28; s.add(l); top.add(s); }
    g.add(top);
    palms.push(top);
    a.add(at(g, Math.cos(ang) * d, Yb + 0.13, Math.sin(ang) * d), 0.5 + r() * 0.5);
  }
  // traffic: two kekes and a bus, always driving
  const rubber = mat(0x17151d), shine = mat(0x223047, { roughness: 0.15 });
  const wheel = () => { const w = tube(0.055, 0.055, 0.04, rubber, 14); w.rotation.x = Math.PI / 2; return w; };
  const keke = (c: number) => {
    const g = new T.Group(), body = mat(c, { roughness: 0.35 });
    g.add(at(box(0.36, 0.13, 0.24, body, 0.05), 0, 0.12, 0), at(box(0.15, 0.13, 0.17, body, 0.05), 0.19, 0.13, 0), at(box(0.33, 0.05, 0.26, mat(0x1c1b22), 0.02), -0.02, 0.37, 0), at(box(0.02, 0.17, 0.2, shine, 0.008), 0.12, 0.27, 0, 0, 0, 0.18), at(box(0.03, 0.2, 0.22, body, 0.01), -0.17, 0.26, 0));
    g.add(at(wheel(), 0.21, 0.055, 0, Math.PI / 2), at(wheel(), -0.1, 0.055, 0.12, Math.PI / 2), at(wheel(), -0.1, 0.055, -0.12, Math.PI / 2));
    return g;
  };
  const bus = new T.Group(), white = mat(0xffffff, { roughness: 0.3 });
  bus.add(at(box(0.56, 0.22, 0.25, white, 0.05), 0, 0.2, 0), at(box(0.57, 0.05, 0.255, mat(PURPLE), 0.01), 0, 0.14, 0), at(box(0.46, 0.08, 0.258, shine, 0.01), -0.02, 0.25, 0));
  for (const x of [-0.17, 0.17]) for (const z of [-0.12, 0.12]) bus.add(at(wheel(), x, 0.055, z, Math.PI / 2));
  const cars = [keke(0xf2b824), bus, keke(0x1f8a55)].map((g, i) => { a.root.add(g); g.traverse((o) => { o.castShadow = true; }); return { g, i }; });
  // the coins children earn
  const coin = new T.CylinderGeometry(0.13, 0.13, 0.035, 28), coins = [0, 1, 2].map((i) => { const m = new T.Mesh(coin, gold()); m.castShadow = true; a.root.add(m); return { m, i }; });
  a.live = (t, _dt, b) => {
    const s = clamp((b - 0.8) * 5);
    for (const { g, i } of cars) {
      const lane = i === 1 ? 1.79 : 1.54, dir = i === 1 ? -1 : 1, x = dir * t * 0.34 + i * 2.2;
      g.position.set(Math.cos(x) * lane, Yb + 0.14, Math.sin(x) * lane);
      g.rotation.y = -x - (dir * Math.PI) / 2;
      g.scale.setScalar(Math.max(0.0001, s * 1.15));
    }
    for (const { m, i } of coins) {
      m.position.set((i - 1) * 0.62, Yb + 0.52 + Math.sin(t * 1.8 + i) * 0.07, 0.85 - Math.abs(i - 1) * 0.15);
      m.rotation.set(Math.PI / 2, 0, t * 1.6 + i);
      m.scale.setScalar(Math.max(0.0001, s));
    }
    palms.forEach((p, i) => { p.rotation.z = Math.sin(t * 1.1 + i) * 0.05; });
  };
  return a;
}

function film() {
  const a = new Thing(53), g = gold();
  a.add(at(box(4.4, 2.6, 0.14, dark(), 0.06), 0, 0.35, -0.35), 0);
  a.screen = new Screen(4.2, 2.42);
  a.add(at(a.screen.mesh, 0, 0.35, -0.272), 0.3);
  // clapper board
  const clap = new T.Group(), black = mat(0x14121b, { roughness: 0.55 });
  const stripes = picture(512, 64, (c) => { c.fillStyle = "#f5f0e6"; c.fillRect(0, 0, 512, 64); c.fillStyle = "#14121b"; for (let x = -32; x < 512; x += 96) { c.beginPath(); c.moveTo(x, 64); c.lineTo(x + 48, 64); c.lineTo(x + 80, 0); c.lineTo(x + 32, 0); c.fill(); } });
  const slate = picture(512, 340, (c) => {
    c.fillStyle = "#14121b"; c.fillRect(0, 0, 512, 340);
    c.strokeStyle = "#f5f0e6"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(24, 150); c.lineTo(488, 150); c.moveTo(24, 240); c.lineTo(488, 240); c.moveTo(256, 240); c.lineTo(256, 320); c.stroke();
    c.fillStyle = "#f5f0e6"; c.font = "62px Georgia"; c.fillText("Not There Yet", 34, 100, 440);
    c.font = `600 34px ${pageFont()}`; c.fillText("Isaac Oyedeji", 34, 208); c.fillText("Scene 1", 34, 294); c.fillText("Take 2", 290, 294);
  });
  const face = new T.Mesh(new T.PlaneGeometry(1.36, 0.9), new T.MeshStandardMaterial({ map: slate, roughness: 0.6 }));
  const strip = () => new T.Mesh(new T.PlaneGeometry(1.4, 0.17), new T.MeshStandardMaterial({ map: stripes, roughness: 0.5 }));
  const arm = new T.Group();
  arm.position.set(-0.7, 0.62, 0);
  arm.add(at(box(1.42, 0.18, 0.07, black, 0.02), 0.71, 0.09, 0), at(strip(), 0.71, 0.09, 0.037));
  clap.add(box(1.42, 0.96, 0.07, black, 0.03), at(face, 0, 0, 0.037), at(box(1.42, 0.17, 0.07, black, 0.02), 0, 0.53, 0), at(strip(), 0, 0.53, 0.037), arm, at(tube(0.05, 0.05, 0.1, g), -0.64, 0.6, 0, Math.PI / 2));
  a.add(at(clap, -1.3, -0.95, 0.75, -0.08, 0.25, 0.06), 0.6);
  // film reel
  const reel = new T.Group(), disc = new T.Shape();
  disc.absarc(0, 0, 0.72, 0, Math.PI * 2, false);
  for (let i = 0; i < 5; i++) { const h = new T.Path(), k = (i / 5) * 6.283; h.absarc(Math.cos(k) * 0.42, Math.sin(k) * 0.42, 0.17, 0, Math.PI * 2, true); disc.holes.push(h); }
  const plate = new T.ExtrudeGeometry(disc, { depth: 0.04, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2, curveSegments: 28 });
  for (const z of [-0.15, 0.11]) { const m = new T.Mesh(plate, silver()); m.castShadow = true; m.position.z = z; reel.add(m); }
  reel.add(at(tube(0.62, 0.62, 0.2, mat(0x2a1c18, { roughness: 0.35 }), 48), 0, 0, 0, Math.PI / 2), at(tube(0.09, 0.09, 0.42, g), 0, 0, 0, Math.PI / 2));
  const hold = new T.Group();
  hold.add(reel);
  a.add(at(hold, 1.5, -0.85, 0.7, 0, -0.35), 0.8);
  a.live = (t, _dt, b) => {
    reel.rotation.z = -t * 1.1;
    const k = (t * 0.35) % 1; // opens slowly, then claps
    arm.rotation.z = b < 0.95 ? 0.5 : k < 0.8 ? 0.5 * ease(k / 0.8) : 0.5 * Math.max(0, 1 - (k - 0.8) * 16);
  };
  return a;
}

/** The corner Isaac records in: ring light, phone and microphone. */
function tools() {
  const a = new Thing(71), d = dark(), g = gold();
  const lamp = new T.Mesh(new T.TorusGeometry(1.5, 0.13, 20, 90), new T.MeshStandardMaterial({ color: 0xffe9b8, emissive: 0xffd27a, emissiveIntensity: 0.55 }));
  a.add(at(lamp, 0, 0.32, -0.18), 0.15);
  const rim = new T.Mesh(new T.TorusGeometry(1.5, 0.17, 16, 90), d);
  rim.castShadow = true;
  a.add(at(rim, 0, 0.32, -0.28), 0);
  a.add(at(tube(0.055, 0.055, 0.6, d), 0, -1.45, -0.28), 0.2);
  for (let i = 0; i < 3; i++) { const p = new T.Group(); p.add(at(tube(0.035, 0.035, 0.85, d), 0, -0.2, 0.32, -1.0)); p.rotation.y = i * 2.09 + 0.5; p.position.set(0, -1.45, -0.28); a.add(p, 0.3); }
  const phone = new T.Group();
  phone.add(box(3.36, 1.92, 0.15, metal(0x3a3547, 0.3), 0.075), at(box(3.28, 1.84, 0.03, glass(), 0.014), 0, 0, 0.068));
  a.screen = new Screen(3.12, 1.72);
  phone.add(at(a.screen.mesh, 0, 0, 0.086));
  a.add(at(phone, 0, 0.32, 0.25), 0.5);
  a.add(at(box(0.36, 2.06, 0.1, d, 0.04), 0, 0.32, 0.1), 0.4);
  const mic = new T.Group(), grille = mat(0xb9b4c4, { metalness: 0.9, roughness: 0.55 });
  const head = new T.Mesh(new T.CapsuleGeometry(0.2, 0.26, 8, 24), grille);
  head.castShadow = true;
  mic.add(at(head, 0, 0.42, 0), at(tube(0.215, 0.215, 0.07, g), 0, 0.36, 0), at(tube(0.14, 0.18, 0.3, d), 0, 0.08, 0), at(tube(0.03, 0.03, 0.5, d), 0, -0.28, 0), at(tube(0.34, 0.38, 0.08, d, 40), 0, -0.55, 0), at(tube(0.345, 0.345, 0.02, g, 40), 0, -0.505, 0));
  a.add(at(mic, 1.55, -1.02, 0.75), 0.85);
  return a;
}

export const makeThings = () => [laptop(), messages(), city(), film(), tools()];
/** How far each one leans towards you, so you see its best side. */
export const LEAN = [0.2, 0.02, 0.36, 0.03, 0.05];
