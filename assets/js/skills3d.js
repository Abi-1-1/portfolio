// «Что умею»: под каждым умением свой маленький объект из частиц.
// Один холст на весь блок, каждый объект рисуется в своём окошке (.sk-obj).
// cube — куб, который «сглаживается» в шар (как подразделение в Blender)
// reel — катушка плёнки с лентой (монтаж), web — слои страницы, net — нейросеть, orb — запасной шар
window.Skills3D = function () {
  const host = document.getElementById("skx"), cv = document.getElementById("skcv");
  if (!host || !cv || !window.THREE) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = innerWidth < 760, N = small ? 900 : 1500;
  const r = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true});
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setScissorTest(true);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const dx = dot.getContext("2d"); dx.beginPath(); dx.arc(16, 16, 14, 0, 7); dx.fillStyle = "#fff"; dx.fill();
  const tex = new THREE.CanvasTexture(dot);
  const c1 = new THREE.Color(0x0e8797), c2 = new THREE.Color(0x1d4f5c), c3 = new THREE.Color(0xa8762b);

  function pick(parts) { // [вес, функция] → функция
    const T = parts.reduce((q, p) => q + p[0], 0);
    return () => { let k = Math.random() * T, j = 0; while (k > parts[j][0] && j < parts.length - 1) k -= parts[j++][0]; return parts[j][1](); };
  }
  const seg = (a, b, j = .01) => [Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), () => { const t = Math.random(); return [0, 1, 2].map(k => a[k] + (b[k] - a[k]) * t + rnd(-j, j)); }];

  // ---- формы: base — точки, extra — данные для анимации ----
  const MAKE = {
    cube() {
      const A = new Float32Array(N * 3), B = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const f = i % 6, u = rnd(-1, 1), v = rnd(-1, 1), s = f % 2 ? 1 : -1;
        let p = f < 2 ? [u, s, v] : f < 4 ? [u, v, s] : [s, u, v];
        if (Math.random() < .35) { const e = Math.floor(rnd(0, 3)); p = p.map((x, k) => k === e ? x : Math.sign(x) || 1); p[e] = rnd(-1, 1); } // рёбра гуще
        A.set(p.map(x => x * .62), i * 3);
        const l = Math.hypot(...p); B.set(p.map(x => x / l * .82), i * 3);
      }
      return {base: A, B, tilt: [.45, .6]};
    },
    reel() {
      const P = [], holes = 5;
      const ring = (r, w, th) => [2 * Math.PI * r * w, () => { const a = rnd(0, 6.283), rr = r + rnd(-th, th); return [Math.cos(a) * rr, Math.sin(a) * rr, rnd(-.06, .06)]; }];
      P.push(ring(.78, 1.4, .02), ring(.7, .6, .01), ring(.16, .8, .02), ring(.08, .4, .01));
      for (let k = 0; k < holes; k++) { const a = k / holes * 6.283; const cx = Math.cos(a) * .44, cy = Math.sin(a) * .44;
        P.push([.5, () => { const b = rnd(0, 6.283); return [cx + Math.cos(b) * .15, cy + Math.sin(b) * .15, rnd(-.06, .06)]; }]); }
      P.push([1.1, () => { const r0 = Math.sqrt(rnd(.03, .49)), a = rnd(0, 6.283); return [Math.cos(a) * r0, Math.sin(a) * r0, Math.random() < .5 ? -.07 : .07]; }]);
      const F = pick(P), base = new Float32Array(N * 3), spin = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        if (i < N * .22) { // лента уходит вбок, с перфорацией по краям
          const t = Math.random(), x = .55 + t * .55, y = -.76 + t * t * .2, edge = Math.random() < .5 ? -1 : 1;
          const hole = Math.random() < .5; base.set([x + (hole ? Math.round(t * 18) / 18 - t : 0) * .9, y, hole ? edge * .16 : rnd(-.2, .2)], i * 3);
        } else { base.set(F(), i * 3); spin[i] = 1; }
      }
      return {base, spin, tilt: [.35, -.5]};
    },
    web() {
      const base = new Float32Array(N * 3), layer = new Uint8Array(N);
      const W = .78, H = .54;
      const L = [
        [seg([-W, -H, 0], [W, -H, 0]), seg([W, -H, 0], [W, H, 0]), seg([W, H, 0], [-W, H, 0]), seg([-W, H, 0], [-W, -H, 0]), seg([-W, H - .16, 0], [W, H - .16, 0]),
          [.2, () => [-W + .1 + Math.floor(rnd(0, 3)) * .08 + rnd(-.02, .02), H - .08 + rnd(-.02, .02), 0]]],
        [[3, () => [rnd(-W + .12, -.05), rnd(-.05, .3), 0]], [1, () => [rnd(-W + .12, -.25), rnd(-.25, -.15), 0]], seg([-W + .12, -.4, 0], [-.3, -.4, 0], .015)],
        [[2.4, () => [rnd(.1, W - .12), rnd(-.45, .3), 0]], seg([.1, .3, 0], [W - .12, .3, 0]), seg([.1, -.45, 0], [W - .12, -.45, 0])]
      ].map(pick);
      for (let i = 0; i < N; i++) { const k = i < N * .5 ? 0 : i < N * .75 ? 1 : 2; layer[i] = k; base.set(L[k](), i * 3); }
      return {base, layer, tilt: [.3, -.5]};
    },
    net() {
      const sizes = [3, 5, 5, 2], nodes = [];
      sizes.forEach((n, l) => { for (let k = 0; k < n; k++) nodes.push([(l - 1.5) * .55, (k - (n - 1) / 2) * .34, rnd(-.12, .12), l]); });
      const edges = [];
      nodes.forEach(a => nodes.forEach(b => { if (b[3] === a[3] + 1) edges.push([a, b]); }));
      const base = new Float32Array(N * 3), pulse = new Float32Array(N), edgeOf = new Int16Array(N).fill(-1);
      for (let i = 0; i < N; i++) {
        if (i < N * .45) { const n = nodes[i % nodes.length], a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), rr = .055 * Math.cbrt(Math.random());
          base.set([n[0] + rr * Math.sin(b) * Math.cos(a), n[1] + rr * Math.cos(b), n[2] + rr * Math.sin(b) * Math.sin(a)], i * 3); }
        else { const e = Math.floor(Math.random() * edges.length), t = Math.random(); edgeOf[i] = i < N * .55 ? e : -1; pulse[i] = t;
          const [a, b] = edges[e]; base.set([0, 1, 2].map(k => a[k] + (b[k] - a[k]) * t), i * 3); if (edgeOf[i] < 0) edgeOf[i] = -2 - e; }
      }
      return {base, edges, pulse, edgeOf, tilt: [.1, -.4]};
    },
    orb() {
      const base = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) { const a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), rr = .8; base.set([rr * Math.sin(b) * Math.cos(a), rr * Math.cos(b), rr * Math.sin(b) * Math.sin(a)], i * 3); }
      return {base, tilt: [.2, 0]};
    }
  };

  const items = [...host.querySelectorAll(".sk")].map((el, n) => {
    const kind = MAKE[el.dataset.kind] ? el.dataset.kind : "orb", d = MAKE[kind]();
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 50); cam.position.set(0, .15, 3.5); cam.lookAt(0, 0, 0);
    const pos = new Float32Array(N * 3), dust = new Float32Array(N * 3), delay = new Float32Array(N);
    for (let i = 0; i < N; i++) { dust.set([rnd(-2.4, 2.4), rnd(-1.6, 1.6), rnd(-1.5, 1.5)], i * 3); delay[i] = Math.random() * .6; }
    pos.set(dust);
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const col = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const c = Math.random() < .07 ? c3 : c1.clone().lerp(c2, Math.random()); col.set([c.r, c.g, c.b], i * 3); }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const g = new THREE.Group(); g.rotation.set(d.tilt[0], d.tilt[1], 0); scene.add(g);
    g.add(new THREE.Points(geo, new THREE.PointsMaterial({size: small ? .045 : .034, map: tex, alphaTest: .4, vertexColors: true, transparent: true, depthWrite: false})));
    const it = {el, box: el.querySelector(".sk-obj"), kind, d, scene, cam, g, geo, pos, dust, delay, t0: -1, hover: 0, hv: 0, phase: n * 1.3};
    el.addEventListener("pointerenter", () => it.hover = 1); el.addEventListener("pointerleave", () => it.hover = 0);
    return it;
  });

  // собираются из пыли, когда блок попадает в экран
  let visible = false;
  new IntersectionObserver(es => es.forEach(e => {
    visible = e.isIntersecting;
    if (visible) items.forEach(it => { if (it.t0 < 0) it.t0 = performance.now() / 1000; });
  }), {threshold: .15}).observe(host);

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const tmp = [0, 0, 0];
  function target(it, i, t, out) { // где точка должна быть сейчас
    const d = it.d, j = i * 3;
    out[0] = d.base[j]; out[1] = d.base[j + 1]; out[2] = d.base[j + 2];
    if (it.kind === "cube") { const m = .5 - .5 * Math.cos(t * .7 + it.phase), k = m * m * (3 - 2 * m); for (let q = 0; q < 3; q++) out[q] += (d.B[j + q] - out[q]) * k; }
    else if (it.kind === "reel" && d.spin[i]) { const a = t * .8, x = out[0], y = out[1]; out[0] = x * Math.cos(a) - y * Math.sin(a); out[1] = x * Math.sin(a) + y * Math.cos(a); }
    else if (it.kind === "web") { out[2] = (d.layer[i] - 1) * (.3 + .12 * Math.sin(t * .9 + it.phase) + it.hv * .2); }
    else if (it.kind === "net" && d.edgeOf[i] >= 0) { // импульсы бегут по связям
      const [a, b] = d.edges[d.edgeOf[i]], s = (d.pulse[i] + t * .35) % 1; for (let q = 0; q < 3; q++) out[q] = a[q] + (b[q] - a[q]) * s; }
    const sc = 1 + it.hv * .07; out[0] *= sc; out[1] *= sc; out[2] *= sc;
  }
  function size() { const w = host.clientWidth, h = host.clientHeight; r.setSize(w, h, false); cv.style.width = w + "px"; cv.style.height = h + "px"; }
  new ResizeObserver(size).observe(host); size();

  function frame() {
    if (!still) requestAnimationFrame(frame);
    if (!visible && !still) return;
    const t = performance.now() / 1000, hb = host.getBoundingClientRect(), H = host.clientHeight;
    r.setClearColor(0, 0); r.setScissor(0, 0, host.clientWidth, H); r.clear();
    for (const it of items) {
      const b = it.box.getBoundingClientRect(), x = b.left - hb.left, y = b.top - hb.top;
      if (b.width < 2) continue;
      it.hv += (it.hover - it.hv) * .08;
      const a0 = it.t0 < 0 ? 0 : (still ? 9 : t - it.t0);
      for (let i = 0, j = 0; i < N; i++, j += 3) {
        target(it, i, t, tmp);
        const k = ease(Math.max(0, Math.min(1, (a0 - it.delay[i]) / 1.6)));
        it.pos[j] = it.dust[j] + (tmp[0] - it.dust[j]) * k; it.pos[j + 1] = it.dust[j + 1] + (tmp[1] - it.dust[j + 1]) * k; it.pos[j + 2] = it.dust[j + 2] + (tmp[2] - it.dust[j + 2]) * k;
      }
      it.geo.attributes.position.needsUpdate = true;
      it.g.rotation.y = it.d.tilt[1] + Math.sin(t * .4 + it.phase) * .3 + (it.kind === "cube" || it.kind === "orb" ? t * .25 : 0);
      it.cam.aspect = b.width / b.height; it.cam.updateProjectionMatrix();
      r.setViewport(x, H - y - b.height, b.width, b.height); r.setScissor(x, H - y - b.height, b.width, b.height);
      r.render(it.scene, it.cam);
    }
  }
  frame();
};
