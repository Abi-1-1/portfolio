// 3D на главной: корейская деревня (ханок) из тысяч частиц над отражающим полом.
// При прокрутке частицы рассыпаются в пыль, фигура перелетает к другой стороне экрана
// и собирается в новый знак. В самом низу пыль разлетается в обе стороны и остаётся.
// Секции задают цель через data-obj: 0 — центр, -1 — слева, 1 — справа, end — разлететься.
{
const cv = document.getElementById("gl");
if (cv && window.THREE) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = innerWidth < 760;
  const N = small ? 4200 : 9000;
  const r = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true});
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const FLOOR = -1.25, Y0 = FLOOR + 1.1;

  // ---------- формы (каждая — N точек) ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  function fromTriangles(tris) { // равномерно по площади
    const areas = tris.map(([a, b, c]) => new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).length());
    const total = areas.reduce((s, x) => s + x, 0), out = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      let k = Math.random() * total, j = 0; while (k > areas[j] && j < areas.length - 1) k -= areas[j++];
      let u = Math.random(), v = Math.random(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
      const [a, b, c] = tris[j];
      out[i * 3] = a.x + (b.x - a.x) * u + (c.x - a.x) * v;
      out[i * 3 + 1] = a.y + (b.y - a.y) * u + (c.y - a.y) * v;
      out[i * 3 + 2] = a.z + (b.z - a.z) * u + (c.z - a.z) * v;
    }
    return out;
  }
  function geoTris(geo) {
    const p = geo.toNonIndexed().attributes.position, t = [];
    for (let i = 0; i < p.count; i += 3) t.push([0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(p, i + k)));
    return t;
  }
  // ---- сборка формы из частей: [вес, функция → точка] ----
  function build(parts) {
    const tot = parts.reduce((q, p) => q + p[0], 0), out = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      let k = Math.random() * tot, j = 0; while (k > parts[j][0] && j < parts.length - 1) k -= parts[j++][0];
      out.set(parts[j][1](), i * 3);
    }
    return out;
  }
  const seg = (a, b, j = 0.008) => () => { const t = Math.random(); return [a[0] + (b[0] - a[0]) * t + rnd(-j, j), a[1] + (b[1] - a[1]) * t + rnd(-j, j), a[2] + (b[2] - a[2]) * t + rnd(-j, j)]; };
  const segs = (list, j) => { const fs = list.map(([a, b]) => [Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), seg(a, b, j)]); return [fs.reduce((q, f) => q + f[0], 0), () => { let k = Math.random() * fs.reduce((q, f) => q + f[0], 0), i = 0; while (k > fs[i][0] && i < fs.length - 1) k -= fs[i++][0]; return fs[i][1](); }]; };
  function box(cx, cy, cz, sx, sy, sz) { // точка на поверхности коробки
    const A = [sx * sz, sx * sz, sx * sy, sx * sy, sy * sz, sy * sz], T = A.reduce((q, x) => q + x, 0);
    return () => { let k = Math.random() * T, f = 0; while (k > A[f]) k -= A[f++];
      const u = rnd(-.5, .5), v = rnd(-.5, .5), sg = f % 2 ? .5 : -.5;
      const p = f < 2 ? [u * sx, sg * sy, v * sz] : f < 4 ? [u * sx, v * sy, sg * sz] : [sg * sx, u * sy, v * sz];
      return [cx + p[0], cy + p[1], cz + p[2]]; };
  }
  const pillar = (x, z, y0, y1, r = .035) => () => { const a = Math.random() * 6.283; return [x + Math.cos(a) * r, rnd(y0, y1), z + Math.sin(a) * r]; };

  // Ханок: каменный цоколь, столбы, решётчатые двери и изогнутая черепичная крыша с поднятыми углами
  function hanok(ox, oz, S, w = 1) {
    const P = (x, y, z) => [ox + x * S, y * S + (1 - S) * -1.0, oz + z * S];
    const wrap = f => () => { const q = f(); return P(q[0], q[1], q[2]); };
    const W = 1.55, D = .92, RIDGE = .5, YE = .1, YR = .6;
    const yEave = u => YE + .2 * Math.pow(Math.abs(u), 3.2);
    function roofPt(u, v) {
      const h = Math.max(0, Math.min(1 - Math.abs(v), (1 - Math.abs(u)) / (1 - RIDGE)));
      const e = 1 - h;
      return [u * W * (1 + .05 * Math.pow(Math.abs(v), 3) * e), yEave(u) + (YR - yEave(u)) * Math.pow(h, 1.45), v * D * (1 + .09 * Math.pow(Math.abs(u), 3) * e)];
    }
    const roofTiles = () => { // ряды черепицы
      let u = rnd(-1, 1), v = rnd(-1, 1);
      const front = (1 - Math.abs(v)) < (1 - Math.abs(u)) / (1 - RIDGE);
      if (front) u = Math.round(u * 24) / 24 + rnd(-.006, .006); else v = Math.round(v * 14) / 14 + rnd(-.008, .008);
      return roofPt(u, v);
    };
    const roofSoft = () => roofPt(rnd(-1, 1), rnd(-1, 1));
    const eave = () => { const s = Math.random() * 4, t = (s % 1) * 2 - 1, side = Math.floor(s); const [u, v] = side === 0 ? [t, 1] : side === 1 ? [t, -1] : side === 2 ? [1, t] : [-1, t]; const q = roofPt(u, v); return [q[0], q[1] - rnd(0, .04), q[2]]; };
    const ridge = () => { const u = rnd(-RIDGE - .02, RIDGE + .02), q = roofPt(u, 0), end = Math.max(0, Math.abs(u) - RIDGE + .06) * 1.6; return [q[0], q[1] + rnd(.01, .06) + end, q[2] + rnd(-.02, .02)]; };
    const hips = () => { const s = Math.random(), sx = Math.random() < .5 ? -1 : 1, sz = Math.random() < .5 ? -1 : 1; const q = roofPt(sx * (RIDGE + (1 - RIDGE) * s), sz * s); return [q[0], q[1] + .025, q[2]]; };
    const xs = [-.96, -.32, .32, .96], zf = .46;
    const pillars = []; xs.forEach(x => { pillars.push(pillar(x, zf, -.82, .06)); pillars.push(pillar(x, -zf, -.82, .06)); });
    const pil = () => pillars[Math.floor(Math.random() * pillars.length)]();
    const lat = []; // решётчатые двери (창살)
    for (let k = 0; k < 3; k++) { const x0 = xs[k] + .05, x1 = xs[k + 1] - .05;
      for (let x = x0; x <= x1 + 1e-6; x += (x1 - x0) / 6) lat.push([[x, -.72, zf], [x, -.02, zf]]);
      for (let y = -.72; y <= -.02; y += .1) lat.push([[x0, y, zf], [x1, y, zf]]); }
    for (const z of [-.3, -.1, .1, .3]) { lat.push([[-.96, -.72, z], [-.96, -.02, z]]); lat.push([[.96, -.72, z], [.96, -.02, z]]); }
    const [, latF] = segs(lat, .004);
    const beams = segs([[[-1.05, .08, zf], [1.05, .08, zf]], [[-1.05, .08, -zf], [1.05, .08, -zf]], [[-1.05, .02, zf], [1.05, .02, zf]], [[-.96, .08, -zf], [-.96, .08, zf]], [[.96, .08, -zf], [.96, .08, zf]]], .01)[1];
    const parts = [[.08, box(0, -.91, 0, 2.35, .18, 1.25)], [.02, box(0, -.95, .7, .5, .1, .22)], [.1, pil], [.13, latF], [.05, beams],
      [.3, roofTiles], [.1, roofSoft], [.1, eave], [.07, ridge], [.05, hips]];
    return parts.map(([q, f]) => [q * w, wrap(f)]);
  }
  // Каменная ограда с черепицей (담장)
  function wall(x0, x1, z, w) {
    return [[w * .6, box((x0 + x1) / 2, -.86, z, x1 - x0, .28, .16)], [w * .4, () => { const x = rnd(x0 - .05, x1 + .05), s = rnd(-1, 1); return [x, -.68 + .06 * (1 - Math.abs(s)) + rnd(-.005, .005), z + s * .16]; }]];
  }
  const VILLAGE = small ? build(hanok(0, 0, 1))
    : build([...hanok(0, 0, 1, .58), ...hanok(-3.25, -1.4, .6, .14), ...hanok(3.3, -1.1, .56, .13), ...wall(-2.75, -1.55, -.2, .07), ...wall(1.55, 2.7, -.35, .07)]);

  // ---- традиционные узоры (плоские, с небольшим объёмом) ----
  const circ = (r, cx = 0, cy = 0, a0 = 0, a1 = 6.2832, th = .04, j = .012) => () => { const a = rnd(a0, a1); return [cx + Math.cos(a) * r + rnd(-j, j), cy + Math.sin(a) * r + rnd(-j, j), rnd(-th, th)]; };
  // 삼태극: круг из трёх «запятых»
  function taegeuk() {
    const parts = [[.3, circ(1.1, 0, 0, 0, 6.2832, .09, .03)], [.08, circ(1.22, 0, 0, 0, 6.2832, .02, .006)]];
    for (let k = 0; k < 3; k++) { const a = k * 2.0944 + .5, c = [Math.cos(a) * .55, Math.sin(a) * .55];
      parts.push([.16, circ(.55, c[0], c[1], a + Math.PI, a + 2 * Math.PI, .06, .014)]); }
    parts.push([.14, () => { const r = Math.sqrt(Math.random()) * 1.06, a = Math.random() * 6.283; return [Math.cos(a) * r, Math.sin(a) * r, rnd(-.03, .03) + .12 * Math.sin(3 * a + r * 4) * (r / 1.06)]; }]);
    return build(parts);
  }
  // 연꽃: розетка лотоса из росписи 단청
  function lotus() {
    const petal = (ang, r0, r1, wd, z) => () => { const s = Math.random(), side = Math.random() < .5 ? -1 : 1, half = wd * Math.pow(Math.sin(Math.PI * s), .8) * (1 - .35 * s);
      const rr = r0 + (r1 - r0) * s, inner = Math.random() < .25 ? Math.random() : 1, x = rr, y = side * half * inner;
      return [Math.cos(ang) * x - Math.sin(ang) * y, Math.sin(ang) * x + Math.cos(ang) * y, z + .28 * (1 - rr * rr) + rnd(-.015, .015)]; };
    const parts = [[.12, circ(1.16, 0, 0, 0, 6.2832, .03, .01)], [.1, circ(.24, 0, 0, 0, 6.2832, .05, .01)]];
    for (let k = 0; k < 8; k++) { parts.push([.06, petal(k * .7854, .3, 1.08, .3, 0)]); parts.push([.035, petal(k * .7854 + .3927, .22, .72, .2, .08)]); }
    for (let k = 0; k < 7; k++) { const a = k * .8976; parts.push([.006, circ(.035, Math.cos(a) * .12, Math.sin(a) * .12, 0, 6.2832, .04, .01)]); }
    return build(parts);
  }
  // 亞자 창살: оконная решётка
  function lattice() {
    const L = [], sq = (r, z) => [[[-r, -r, z], [r, -r, z]], [[r, -r, z], [r, r, z]], [[r, r, z], [-r, r, z]], [[-r, r, z], [-r, -r, z]]];
    L.push(...sq(1.05, 0), ...sq(.95, 0));
    const cross = (a, b) => { const v = [[-a, b], [a, b], [a, a], [b, a], [b, -a], [a, -a], [a, -b], [-a, -b], [-a, -a], [-b, -a], [-b, a], [-a, a]];
      return v.map((p, i) => [[p[0], p[1], 0], [v[(i + 1) % 12][0], v[(i + 1) % 12][1], 0]]); };
    L.push(...cross(.3, .95), ...cross(.14, .55));
    for (const s of [-1, 1]) for (const t of [-1, 1]) { const c = .62; L.push(...sq(.16, 0).map(([a, b]) => [[a[0] + s * c, a[1] + t * c, 0], [b[0] + s * c, b[1] + t * c, 0]]));
      L.push([[s * .3, t * .62, 0], [s * .46, t * .62, 0]], [[s * .78, t * .62, 0], [s * .95, t * .62, 0]], [[s * .62, t * .3, 0], [s * .62, t * .46, 0]], [[s * .62, t * .78, 0], [s * .62, t * .95, 0]]); }
    const [, f] = segs(L, .012);
    return build([[1, () => { const q = f(); q[2] = rnd(-.07, .07); return q; }]]);
  }
  const SHAPES = {village: VILLAGE, pats: [taegeuk(), lotus(), lattice()]};
  // разлёт в обе стороны
  const SCATTER = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const side = i % 2 ? 1 : -1;
    // осколки ложатся на пол по обе стороны: невысокие кучки, ближе к центру гуще
    const dd = Math.pow(Math.random(), 1.4), heap = Math.pow(Math.random(), 4) * 0.55 * (1 - dd);
    SCATTER[i * 3] = side * (2.4 + dd * 5.2); SCATTER[i * 3 + 1] = -1.08 + heap; SCATTER[i * 3 + 2] = rnd(-3.2, 1.4);
  }

  // ---------- частицы ----------
  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const dx = dot.getContext("2d"); dx.beginPath(); dx.arc(16, 16, 14, 0, Math.PI * 2); dx.fillStyle = "#fff"; dx.fill();
  const tex = new THREE.CanvasTexture(dot);
  const pos = new Float32Array(SHAPES.village);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const col = new Float32Array(N * 3), c1 = new THREE.Color(0x0e8797), c2 = new THREE.Color(0x1d4f5c), c3 = new THREE.Color(0xa8762b);
  for (let i = 0; i < N; i++) { const c = Math.random() < 0.06 ? c3 : c1.clone().lerp(c2, Math.random()); col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({size: small ? 0.05 : 0.038, map: tex, alphaTest: 0.4, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false});
  const outer = new THREE.Group(); scene.add(outer);
  const inner = new THREE.Group(); outer.add(inner);
  inner.add(new THREE.Points(geo, mat));
  const reflMat = mat.clone(); reflMat.opacity = 0.14;
  const refl = new THREE.Group(); outer.add(refl);
  refl.add(new THREE.Points(geo, reflMat));
  // мягкая тень
  const sc = document.createElement("canvas"); sc.width = sc.height = 128;
  const sx = sc.getContext("2d"), gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(20,30,40,.32)"); gr.addColorStop(1, "rgba(20,30,40,0)"); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadowMat = new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false});
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), shadowMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = FLOOR + 0.001; outer.add(shadow);

  // ---------- камера и размер ----------
  let w = 1, h = 1;
  function size() {
    w = innerWidth; h = innerHeight;
    r.setSize(w, h, false); cam.aspect = w / h;
    cam.position.set(0, 0.6, w < 760 ? 13 : 10); cam.lookAt(0, 0.05, 0);
    cam.updateProjectionMatrix();
  }
  addEventListener("resize", size); size();

  // ---------- переходы ----------
  const from = new Float32Array(N * 3), mid = new Float32Array(N * 3), delay = new Float32Array(N);
  for (let i = 0; i < N; i++) delay[i] = Math.random() * 0.45;
  let to = SHAPES.village, tStart = -1, DUR = 1.7, curKey = "0", scattered = false;
  let outerTarget = 0;
  function morph(target, fly) {
    from.set(pos);
    for (let i = 0; i < N * 3; i += 3) { // промежуточная точка — облако пыли
      const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), d = fly ? rnd(1.2, 2.6) : rnd(0.4, 1.2);
      mid[i] = (from[i] + target[i]) / 2 + d * Math.sin(b) * Math.cos(a);
      mid[i + 1] = (from[i + 1] + target[i + 1]) / 2 + d * Math.cos(b) * 0.7 + (target === SCATTER ? 1.2 : 0);
      mid[i + 2] = (from[i + 2] + target[i + 2]) / 2 + d * Math.sin(b) * Math.sin(a);
    }
    to = target; tStart = clock.getElapsedTime();
  }
  let chapterShape = 0;
  function pick() {
    let best = null, bd = 1e9;
    for (const s of document.querySelectorAll("[data-obj]")) {
      const b = s.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - h / 2);
      if (d < bd) { bd = d; best = s; }
    }
    const key = best ? best.dataset.obj + (best.dataset.idx || "") : "0";
    if (key === curKey) return;
    curKey = key;
    const v = best ? best.dataset.obj : "0";
    const span = w < 760 ? 0 : Math.min(2.6, cam.aspect * 1.6);
    if (v === "end") { scattered = true; outerTarget = 0; morph(SCATTER, true); return; }
    scattered = false;
    outerTarget = (+v || 0) * span;
    const idx = +(best.dataset.idx || 0);
    const shape = v === "0" ? SHAPES.village : SHAPES.pats[idx % 3];
    morph(shape, true);
  }
  addEventListener("scroll", pick, {passive: true});
  setTimeout(pick, 400);

  // ---------- вращение мышкой (без выделения текста) ----------
  let spinV = 0, dragX = null, tiltX = 0, rotOff = 0;
  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button || e.target.closest("a,button,input,textarea,select,label")) return;
    dragX = e.clientX; e.preventDefault(); document.documentElement.classList.add("dragging");
  });
  addEventListener("pointermove", e => {
    if (dragX === null) return;
    spinV += (e.clientX - dragX) * 0.004; tiltX = Math.max(-0.5, Math.min(0.5, tiltX + e.movementY * 0.003)); dragX = e.clientX;
  });
  addEventListener("pointerup", () => { dragX = null; document.documentElement.classList.remove("dragging"); });

  // ---------- кадр ----------
  const clock = new THREE.Clock();
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function frame() {
    requestAnimationFrame(frame);
    const t = clock.getElapsedTime();
    if (tStart >= 0) {
      let done = true;
      for (let i = 0, j = 0; i < N; i++, j += 3) {
        let k = (t - tStart - delay[i]) / DUR; if (k < 1) done = false; k = Math.max(0, Math.min(1, k)); const e = ease(k), q = 1 - e;
        pos[j] = q * q * from[j] + 2 * q * e * mid[j] + e * e * to[j];
        pos[j + 1] = q * q * from[j + 1] + 2 * q * e * mid[j + 1] + e * e * to[j + 1];
        pos[j + 2] = q * q * from[j + 2] + 2 * q * e * mid[j + 2] + e * e * to[j + 2];
      }
      geo.attributes.position.needsUpdate = true;
      if (done) tStart = -1;
    }
    outer.position.x += (outerTarget - outer.position.x) * 0.045;
    spinV *= 0.94;
    const bob = scattered ? 0 : Math.sin(t * 1.1) * 0.1;
    inner.position.y = Y0 + bob;
    // лёгкое покачивание вместо полного оборота; мышкой можно повернуть, потом фигура мягко возвращается
    rotOff += spinV * 0.1; if (dragX === null) rotOff *= 0.985;
    const sway = scattered ? 0 : Math.sin(t * 0.32) * 0.32;
    inner.rotation.y += (sway + rotOff - inner.rotation.y) * 0.06;
    inner.rotation.x += (tiltX - inner.rotation.x) * 0.08; tiltX *= 0.98;
    refl.position.y = 2 * FLOOR - inner.position.y; refl.scale.y = -1;
    refl.rotation.y = inner.rotation.y; refl.rotation.x = -inner.rotation.x;
    shadowMat.opacity += ((scattered ? 0 : 1) - shadowMat.opacity) * 0.05;
    r.render(scene, cam);
  }
  if (still) r.render(scene, cam); else frame();
}
}
