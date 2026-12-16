// Узбекский национальный узор как 3D-объект из частиц (в одном стиле с корейскими узорами на главной).
// Частицы по очереди собираются в разные узоры: восьмиконечный гирих, двенадцатиконечную розетку,
// «бодом» (миндаль) и шестиконечную звезду-решётку. Между узорами они рассыпаются в пыль.
window.Ornament = function (box) {
  if (!window.THREE) return;
  const cv = document.createElement("canvas"); box.append(cv);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = innerWidth < 760, N = small ? 2600 : 4200;
  const r = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true}); r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 50); cam.position.set(0, 0, 5.6);
  const rnd = (a, b) => a + Math.random() * (b - a);

  // ---- сборка из линий и дуг ----
  function build(parts) {
    const tot = parts.reduce((q, p) => q + p[0], 0), out = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { let k = Math.random() * tot, j = 0; while (k > parts[j][0] && j < parts.length - 1) k -= parts[j++][0]; out.set(parts[j][1](), i * 3); }
    return out;
  }
  const seg = (a, b, th = .05) => [Math.hypot(b[0] - a[0], b[1] - a[1]), () => { const t = Math.random(); return [a[0] + (b[0] - a[0]) * t + rnd(-.01, .01), a[1] + (b[1] - a[1]) * t + rnd(-.01, .01), rnd(-th, th)]; }];
  const arc = (cx, cy, R, a0 = 0, a1 = 6.2832, th = .05) => [Math.abs(a1 - a0) * R, () => { const a = rnd(a0, a1); return [cx + Math.cos(a) * R + rnd(-.01, .01), cy + Math.sin(a) * R + rnd(-.01, .01), rnd(-th, th)]; }];
  const P = (a, R) => [Math.cos(a) * R, Math.sin(a) * R];
  function starPoly(n, step, R, rot = 0, th) { // звезда {n/step}
    const v = [...Array(n)].map((_, i) => P(rot + i * 2 * Math.PI / n, R));
    return v.map((p, i) => seg(p, v[(i + step) % n], th));
  }
  function ringPoly(n, R, rot = 0, th) { const v = [...Array(n)].map((_, i) => P(rot + i * 2 * Math.PI / n, R)); return v.map((p, i) => seg(p, v[(i + 1) % n], th)); }

  const girih8 = () => build([...starPoly(8, 3, 1.05, Math.PI / 8, .07), ...ringPoly(8, 1.22, Math.PI / 8, .04), ...starPoly(8, 3, .5, 0, .05), arc(0, 0, .2, 0, 6.2832, .06), arc(0, 0, 1.34, 0, 6.2832, .02)]);
  const rose12 = () => {
    const L = [...starPoly(12, 5, 1.1, 0, .06), arc(0, 0, .42, 0, 6.2832, .06), arc(0, 0, 1.3, 0, 6.2832, .03)];
    for (let k = 0; k < 12; k++) { const c = P(k * Math.PI / 6 + Math.PI / 12, 1.18); L.push(arc(c[0], c[1], .1, 0, 6.2832, .04)); }
    return build(L);
  };
  const bodom = () => { // четыре «миндаля» (бодом) с загнутым кончиком вокруг центра
    const L = [arc(0, 0, .16, 0, 6.2832, .06), arc(0, 0, 1.32, 0, 6.2832, .02)];
    for (let k = 0; k < 4; k++) {
      const rot = k * Math.PI / 2 + Math.PI / 4;
      const curve = (sc, w) => [2.2 * sc, () => {
        const a = Math.random() * Math.PI * 2;
        const x = (Math.cos(a) * .32 + .55) * sc; let y = Math.sin(a) * .22 * sc * (1 - .55 * Math.cos(a));
        const bend = Math.max(0, x - .62 * sc); y += bend * bend * 2.2;
        const X = x * Math.cos(rot) - y * Math.sin(rot), Y = x * Math.sin(rot) + y * Math.cos(rot);
        return [X * 1.25 + rnd(-.01, .01), Y * 1.25 + rnd(-.01, .01), rnd(-w, w)]; }];
      L.push(curve(1, .07), curve(.62, .05));
      const c = P(rot, .7 * 1.25); L.push(arc(c[0], c[1], .06, 0, 6.2832, .05));
    }
    return build(L);
  };
  const hex6 = () => build([...starPoly(6, 2, 1.12, Math.PI / 2, .07), ...ringPoly(6, .65, 0, .05), ...ringPoly(6, 1.28, Math.PI / 2, .03), ...starPoly(6, 2, .4, 0, .05), arc(0, 0, .12, 0, 6.2832, .05)]);
  const SHAPES = [girih8(), rose12(), bodom(), hex6()];

  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const dx = dot.getContext("2d"); dx.beginPath(); dx.arc(16, 16, 14, 0, 7); dx.fillStyle = "#fff"; dx.fill();
  const pos = new Float32Array(SHAPES[0]), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const col = new Float32Array(N * 3), c1 = new THREE.Color(0x0e8797), c2 = new THREE.Color(0x1d4f5c), c3 = new THREE.Color(0xa8762b);
  for (let i = 0; i < N; i++) { const c = Math.random() < .1 ? c3 : c1.clone().lerp(c2, Math.random()); col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const g = new THREE.Group(); scene.add(g);
  g.add(new THREE.Points(geo, new THREE.PointsMaterial({size: small ? .055 : .046, map: new THREE.CanvasTexture(dot), alphaTest: .4, vertexColors: true, transparent: true, depthWrite: false})));

  const from = new Float32Array(N * 3), mid = new Float32Array(N * 3), delay = new Float32Array(N);
  for (let i = 0; i < N; i++) delay[i] = Math.random() * .5;
  let to = SHAPES[0], tStart = -1, k = 0;
  function morph(target) {
    from.set(pos);
    for (let i = 0; i < N * 3; i += 3) { const a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), d = rnd(.3, .9);
      mid[i] = (from[i] + target[i]) / 2 + d * Math.sin(b) * Math.cos(a); mid[i + 1] = (from[i + 1] + target[i + 1]) / 2 + d * Math.cos(b); mid[i + 2] = (from[i + 2] + target[i + 2]) / 2 + d * Math.sin(b) * Math.sin(a); }
    to = target; tStart = performance.now() / 1000;
  }
  const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.position.z = 4.6 / Math.min(1, w / h) + 1.4; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(box); size();
  let visible = true; new IntersectionObserver(es => visible = es[0].isIntersecting).observe(box);
  if (!still) setInterval(() => { if (visible) { k = (k + 1) % SHAPES.length; morph(SHAPES[k]); } }, 6500);
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function frame() {
    if (!still) requestAnimationFrame(frame);
    if (!visible) return;
    const t = performance.now() / 1000;
    if (tStart >= 0) {
      let done = true;
      for (let i = 0, j = 0; i < N; i++, j += 3) {
        let q = (t - tStart - delay[i]) / 1.8; if (q < 1) done = false; q = Math.max(0, Math.min(1, q)); const e = ease(q), u = 1 - e;
        pos[j] = u * u * from[j] + 2 * u * e * mid[j] + e * e * to[j]; pos[j + 1] = u * u * from[j + 1] + 2 * u * e * mid[j + 1] + e * e * to[j + 1]; pos[j + 2] = u * u * from[j + 2] + 2 * u * e * mid[j + 2] + e * e * to[j + 2];
      }
      geo.attributes.position.needsUpdate = true; if (done) tStart = -1;
    }
    g.rotation.y = Math.sin(t * .45) * .5; g.rotation.x = Math.sin(t * .3) * .18; g.rotation.z = t * .05;
    g.position.y = .16 + Math.sin(t * 1.1) * .04;
    r.render(scene, cam);
  }
  frame();
};
