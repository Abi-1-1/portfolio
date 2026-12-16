// Университет как 3D-объект из частиц (в том же стиле, что ханоки на главной и узбекский узор).
// Пока нет своих фото университета, частицы по очереди собираются в кампус, шапочку выпускника
// и нейросеть (факультет ИИ). Когда в кабинете добавлены фото, вместо этого показываются они.
window.Campus = function (box) {
  if (!window.THREE) return;
  const cv = document.createElement("canvas"); box.append(cv);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = innerWidth < 760, N = small ? 3200 : 6000;
  const r = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true}); r.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60);
  const rnd = (a, b) => a + Math.random() * (b - a), j = () => rnd(-.008, .008);

  function build(parts) {
    const tot = parts.reduce((q, p) => q + p[0], 0), out = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { let k = Math.random() * tot, n = 0; while (k > parts[n][0] && n < parts.length - 1) k -= parts[n++][0]; out.set(parts[n][1](), i * 3); }
    return out;
  }
  const seg = (a, b, w = 1) => [Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) * w, () => { const t = Math.random(); return [a[0] + (b[0] - a[0]) * t + j(), a[1] + (b[1] - a[1]) * t + j(), a[2] + (b[2] - a[2]) * t + j()]; }];
  const fill = (o, u, v, w = .25) => [Math.hypot(...u) * Math.hypot(...v) * w, () => { const s = Math.random(), t = Math.random(); return [o[0] + u[0] * s + v[0] * t, o[1] + u[1] * s + v[1] * t, o[2] + u[2] * s + v[2] * t]; }];
  // Коробка: рёбра + сетка окон на передней грани
  function box3(x0, x1, y0, y1, z0, z1, cols = 0, rows = 0) {
    const L = [], c = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([a, b]) => L.push(seg(c[a], c[b], 1.4)));
    for (let i = 1; i < cols; i++) { const x = x0 + (x1 - x0) * i / cols; L.push(seg([x, y0, z1], [x, y1, z1], .7)); }
    for (let i = 1; i < rows; i++) { const y = y0 + (y1 - y0) * i / rows; L.push(seg([x0, y, z1], [x1, y, z1], .7)); }
    L.push(fill([x0, y0, z1], [x1 - x0, 0, 0], [0, y1 - y0, 0], .18));
    return L;
  }
  const tree = (x, z, h) => [[h * 2.2, () => { const a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), R = h * .42 * Math.cbrt(Math.random()); return [x + R * Math.sin(b) * Math.cos(a), h * .75 + R * Math.cos(b) * .9 - 1, z + R * Math.sin(b) * Math.sin(a)]; }], seg([x, -1, z], [x, h * .5 - 1, z], 1)];
  const ring = (cx, cy, cz, R, n = 1, ry = 1) => [6.283 * R * n, () => { const a = rnd(0, 6.283); return [cx + Math.cos(a) * R, cy, cz + Math.sin(a) * R * ry]; }];

  const campus = () => {
    const L = [];
    L.push(...box3(-2.7, -.5, -1, .25, -.6, .35, 9, 4));          // левое крыло
    L.push(...box3(-.55, .55, -1, 1.15, -.5, .5, 4, 7));           // центральная башня
    L.push(...box3(.5, 2.7, -1, .55, -.7, .25, 9, 5));             // правое крыло
    L.push(seg([-.55, 1.15, .5], [0, 1.45, 0], 1), seg([.55, 1.15, .5], [0, 1.45, 0], 1), seg([-.55, 1.15, -.5], [0, 1.45, 0], 1), seg([.55, 1.15, -.5], [0, 1.45, 0], 1));
    L.push(...box3(-.35, .35, -1, -.45, .5, .95, 2, 0));          // вход с навесом
    L.push(seg([-3.3, -1, 1.25], [3.3, -1, 1.25], 1.2), seg([-3.3, -1, .9], [3.3, -1, .9], .6));  // дорожка
    L.push(...tree(-3.05, .75, .9), ...tree(-1.2, 1.05, .75), ...tree(1.3, 1.05, .8), ...tree(3.05, .7, 1));
    for (const x of [-2.2, 2.2]) L.push(seg([x, -1, 1.2], [x, -.35, 1.2], .8), ring(x, -.33, 1.2, .07, 3));  // фонари
    return build(L);
  };
  const cap = () => { // шапочка выпускника
    const s = 1.7, y = .7, P = [[0, y, -s], [s, y, 0], [0, y, s], [-s, y, 0]], L = [];
    P.forEach((p, i) => L.push(seg(p, P[(i + 1) % 4], 1.6)));
    L.push(fill([0, y, -s], [s, 0, s], [-s, 0, s], .5));
    L.push([5, () => { const a = rnd(0, 6.283); return [Math.cos(a) * .95, rnd(y - .8, y - .04), Math.sin(a) * .95]; }]);  // околыш
    L.push(ring(0, y - .82, 0, .95, 1.3), ring(0, y - .04, 0, .95, .6));
    L.push(seg([0, y + .02, 0], [1.15, y + .02, .25], 1), seg([1.15, y + .02, .25], [1.2, -.35, .3], 1.2));
    L.push([1.4, () => { const a = rnd(0, 6.283), R = rnd(0, .1); return [1.2 + Math.cos(a) * R, -.35 - rnd(0, .45), .3 + Math.sin(a) * R]; }]);
    return build(L);
  };
  const net = () => { // нейросеть: слои узлов и связи
    const layers = [4, 6, 6, 3], xs = [-2.4, -.8, .8, 2.4], nodes = layers.map((n, l) => [...Array(n)].map((_, i) => [xs[l], (i - (n - 1) / 2) * .42, Math.sin(i * 1.7 + l) * .35]));
    const L = [];
    nodes.forEach(col => col.forEach(p => L.push([1.4, () => { const a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), R = .08; return [p[0] + R * Math.sin(b) * Math.cos(a), p[1] + R * Math.cos(b), p[2] + R * Math.sin(b) * Math.sin(a)]; }])));
    for (let l = 0; l < nodes.length - 1; l++) nodes[l].forEach(a => nodes[l + 1].forEach(b => L.push(seg(a, b, .35))));
    return build(L);
  };
  const SHAPES = [campus(), cap(), net()];

  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const dx = dot.getContext("2d"); dx.beginPath(); dx.arc(16, 16, 14, 0, 7); dx.fillStyle = "#fff"; dx.fill();
  const pos = new Float32Array(SHAPES[0]), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const col = new Float32Array(N * 3), c1 = new THREE.Color(0x0e8797), c2 = new THREE.Color(0x1d4f5c), c3 = new THREE.Color(0xa8762b);
  for (let i = 0; i < N; i++) { const c = Math.random() < .08 ? c3 : c1.clone().lerp(c2, Math.random()); col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const g = new THREE.Group(); scene.add(g);
  g.add(new THREE.Points(geo, new THREE.PointsMaterial({size: small ? .05 : .042, map: new THREE.CanvasTexture(dot), alphaTest: .4, vertexColors: true, transparent: true, depthWrite: false})));

  const from = new Float32Array(N * 3), mid = new Float32Array(N * 3), delay = new Float32Array(N);
  for (let i = 0; i < N; i++) delay[i] = Math.random() * .5;
  let to = SHAPES[0], tStart = -1, k = 0;
  function morph(target) {
    from.set(pos);
    for (let i = 0; i < N * 3; i += 3) { const a = rnd(0, 6.283), b = Math.acos(rnd(-1, 1)), d = rnd(.3, 1);
      mid[i] = (from[i] + target[i]) / 2 + d * Math.sin(b) * Math.cos(a); mid[i + 1] = (from[i + 1] + target[i + 1]) / 2 + d * Math.cos(b); mid[i + 2] = (from[i + 2] + target[i + 2]) / 2 + d * Math.sin(b) * Math.sin(a); }
    to = target; tStart = performance.now() / 1000;
  }
  const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h;
    const tv = Math.tan(15 * Math.PI / 180), z = Math.max(1.9 / tv, 3.8 / (tv * w / h)) + 1.4;
    cam.position.set(0, 1.5, z); cam.lookAt(0, .2, 0); cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(box); size();
  let visible = true; new IntersectionObserver(es => visible = es[0].isIntersecting).observe(box);
  if (!still) setInterval(() => { if (visible) { k = (k + 1) % SHAPES.length; morph(SHAPES[k]); } }, 7000);
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function frame() {
    if (!still) requestAnimationFrame(frame);
    if (!visible) return;
    const t = performance.now() / 1000;
    if (tStart >= 0) {
      let done = true;
      for (let i = 0, n = 0; i < N; i++, n += 3) {
        let q = (t - tStart - delay[i]) / 1.9; if (q < 1) done = false; q = Math.max(0, Math.min(1, q)); const e = ease(q), u = 1 - e;
        pos[n] = u * u * from[n] + 2 * u * e * mid[n] + e * e * to[n]; pos[n + 1] = u * u * from[n + 1] + 2 * u * e * mid[n + 1] + e * e * to[n + 1]; pos[n + 2] = u * u * from[n + 2] + 2 * u * e * mid[n + 2] + e * e * to[n + 2];
      }
      geo.attributes.position.needsUpdate = true; if (done) tStart = -1;
    }
    g.rotation.y = Math.sin(t * .35) * .38; g.position.y = Math.sin(t * 1.1) * .04;
    r.render(scene, cam);
  }
  frame();
};
