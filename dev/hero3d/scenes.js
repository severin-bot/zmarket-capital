// 3D scenes for the sub pages. Each page has <div class="s3d" data-scene="..."> and this file builds the scene into it.
// Build: cd dev/hero3d && npm run build  (writes /scenes3d.js, loaded lazily by fx3d.js)
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial,
  PlaneGeometry, SphereGeometry, IcosahedronGeometry, TorusGeometry, TubeGeometry, ExtrudeGeometry, Shape, Path,
  CatmullRomCurve3, Vector3, Vector2, CanvasTexture, SRGBColorSpace, ACESFilmicToneMapping, PMREMGenerator,
  DirectionalLight, PointLight, EdgesGeometry, LineSegments, LineBasicMaterial, BufferGeometry, Float32BufferAttribute,
  Points, PointsMaterial, AdditiveBlending, MathUtils, Color, DoubleSide
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

var ACC = 0x3ee0a8, ACC2 = 0x5cf2bf, BLUE = 0x6b7cff;
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var light = function () { return document.documentElement.getAttribute('data-theme') === 'light'; };
var texts = function (sel) { return [].map.call(document.querySelectorAll(sel), function (e) { return e.textContent.trim(); }); };

function roundRect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
function wrap(x, text, maxW) {
  var words = text.split(' '), lines = [], cur = '';
  words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
  if (cur) lines.push(cur); return lines;
}
// a label card texture: number, title, optional small text
function card(num, title, sub, w, h, opt) {
  opt = opt || {};
  var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d');
  var g = x.createLinearGradient(0, 0, w, h);
  if (opt.clear) { x.clearRect(0, 0, w, h); }
  else { g.addColorStop(0, 'rgba(20,32,48,.92)'); g.addColorStop(1, 'rgba(10,16,26,.92)'); x.fillStyle = g; roundRect(x, 4, 4, w - 8, h - 8, 26); x.fill(); x.strokeStyle = 'rgba(92,242,191,.55)'; x.lineWidth = 3; x.stroke(); }
  var pad = Math.round(w * 0.07);
  if (num) { x.fillStyle = '#5cf2bf'; x.font = '700 ' + Math.round(h * 0.13) + 'px Inter, system-ui, sans-serif'; x.fillText(num, pad, pad + h * 0.12); }
  x.fillStyle = '#eef3f8'; x.font = '600 ' + Math.round(h * (opt.big ? 0.2 : 0.15)) + 'px Inter, system-ui, sans-serif';
  var y = num ? pad + h * 0.34 : h * 0.42 + (opt.big ? h * 0.08 : 0);
  wrap(x, title, w - pad * 2).slice(0, 2).forEach(function (l, i) { x.fillText(l, pad, y + i * h * 0.19); });
  if (sub) { x.fillStyle = 'rgba(200,214,230,.78)'; x.font = '400 ' + Math.round(h * 0.085) + 'px Inter, system-ui, sans-serif'; wrap(x, sub, w - pad * 2).slice(0, 3).forEach(function (l, i) { x.fillText(l, pad, h * 0.72 + i * h * 0.11); }); }
  var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t;
}
function glowDot() {
  var c = document.createElement('canvas'); c.width = c.height = 64; var x = c.getContext('2d');
  var g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(92,242,191,.9)'); g.addColorStop(1, 'rgba(92,242,191,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new CanvasTexture(c);
}

function stage(el, camPos, look) {
  var canvas = document.createElement('canvas'); canvas.className = 's3d-c'; canvas.setAttribute('aria-hidden', 'true'); el.appendChild(canvas);
  var renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.outputColorSpace = SRGBColorSpace;
  var scene = new Scene(), pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
  var camera = new PerspectiveCamera(32, 1, 0.1, 100); camera.position.copy(camPos); camera.lookAt(look);
  var key = new DirectionalLight(0xffffff, 1.2); key.position.set(-4, 6, 5); scene.add(key);
  var rim = new PointLight(ACC, 30, 14, 1.6); rim.position.set(3.5, 2.5, -2); scene.add(rim);
  var fill = new PointLight(BLUE, 14, 14, 1.6); fill.position.set(-4, 0.5, 2.5); scene.add(fill);
  function size() { var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  size(); if ('ResizeObserver' in window) new ResizeObserver(size).observe(canvas);
  var ptr = new Vector2(), ptrS = new Vector2();
  addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); ptr.set(MathUtils.clamp((e.clientX - r.left) / r.width * 2 - 1, -1.5, 1.5), MathUtils.clamp((e.clientY - r.top) / r.height * 2 - 1, -1.5, 1.5)); }, { passive: true });
  function prog() { var r = el.getBoundingClientRect(), vh = innerHeight; return MathUtils.clamp((vh - r.top) / (vh + r.height), 0, 1); }
  var st = { renderer: renderer, scene: scene, camera: camera, ptr: ptrS, el: el, prog: 0 };
  var t0 = performance.now(), running = false, visible = true, raf = 0, upd = null;
  var COARSE30 = window.matchMedia && matchMedia('(pointer:coarse)').matches, lastF = 0; // phones: ~30 fps saves battery and keeps scrolling smooth
  function frame(now) {
    if (COARSE30 && now - lastF < 30) { if (running) raf = requestAnimationFrame(frame); return; } lastF = now;
    raf = 0; var t = (now - t0) / 1000; ptrS.lerp(ptr, 0.06); st.prog += (prog() - st.prog) * 0.08;
    if (upd) upd(reduce ? 2.5 : t, st);
    renderer.toneMappingExposure = light() ? 1.15 : 1.05;
    renderer.render(scene, camera); if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(el);
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  st.run = function (fn) { upd = fn; if (reduce) { frame(performance.now()); setTimeout(function () { frame(performance.now()); }, 500); } else start(); el.classList.add('s3d-on'); };
  return st;
}

// ---------- Platform: exploded technology stack ----------
function stackScene(el) {
  var s = stage(el, new Vector3(0, 5.2, 8.4), new Vector3(0, 1.5, 0));
  var names = texts('.stack .layer b'), subs = texts('.stack .layer span'), nums = texts('.stack .layer i');
  if (names.length < 3) { names = ['Front end', 'Markets & liquidity', 'Back office']; subs = ['', '', '']; nums = ['01', '02', '03']; }
  var root = new Group(); s.scene.add(root);
  var slabs = [];
  for (var i = 0; i < 3; i++) {
    var g = new Group();
    var body = new Mesh(new RoundedBoxGeometry(3.6, 0.16, 2.3, 4, 0.06), new MeshStandardMaterial({ color: i === 0 ? 0x0f2a3a : 0x0b1622, metalness: 0.2, roughness: 0.55, transparent: true, opacity: 0.96 }));
    g.add(body);
    var edges = new LineSegments(new EdgesGeometry(new RoundedBoxGeometry(3.6, 0.16, 2.3, 1, 0.06), 30), new LineBasicMaterial({ color: ACC2, transparent: true, opacity: 0.55 }));
    g.add(edges);
    var top = new Mesh(new PlaneGeometry(3.4, 2.1), new MeshBasicMaterial({ map: card(nums[2 - i] || '', names[2 - i], subs[2 - i], 1024, 632, {}), transparent: true, toneMapped: false }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.082; g.add(top);
    root.add(g); slabs.push(g);
  }
  // data particles rising through the stack
  var N = 140, pos = new Float32Array(N * 3), seeds = [];
  for (var k = 0; k < N; k++) { seeds.push([MathUtils.randFloatSpread(3), MathUtils.randFloatSpread(1.9), Math.random()]); }
  var pg = new BufferGeometry(); pg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  var pts = new Points(pg, new PointsMaterial({ size: 0.09, map: glowDot(), transparent: true, depthWrite: false, blending: AdditiveBlending, color: ACC2 }));
  root.add(pts);
  root.rotation.y = -0.55;
  s.run(function (t, st) {
    var gap = MathUtils.lerp(1.05, 1.65, MathUtils.smoothstep(st.prog, 0.15, 0.6));
    slabs.forEach(function (g, i) { g.position.y = i * gap + Math.sin(t * 1.2 + i) * 0.04; });
    root.rotation.y = -0.55 + st.ptr.x * 0.35 + Math.sin(t * 0.25) * 0.08;
    root.rotation.x = st.ptr.y * 0.08;
    var top = gap * 2 + 0.2;
    for (var k = 0; k < N; k++) { var sd = seeds[k], y = ((sd[2] + t * 0.18) % 1) * top; pos[k * 3] = sd[0]; pos[k * 3 + 1] = y; pos[k * 3 + 2] = sd[1]; }
    pg.attributes.position.needsUpdate = true;
  });
}

// ---------- Solutions: four industries orbiting a core ----------
function orbitScene(el) {
  var s = stage(el, new Vector3(0, 1.8, 10.5), new Vector3(0, 0, 0));
  var names = texts('#solutions .card h3'); if (names.length < 4) names = ['Trading platforms', 'iGaming & sportsbooks', 'Prop trading firms', 'Media & communities'];
  var root = new Group(); s.scene.add(root);
  var core = new Mesh(new IcosahedronGeometry(1.0, 1), new MeshPhysicalMaterial({ color: 0x0d1f2a, metalness: 0.6, roughness: 0.15, clearcoat: 1, emissive: ACC, emissiveIntensity: 0.18, flatShading: true }));
  root.add(core);
  var wire = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(1.22, 1)), new LineBasicMaterial({ color: ACC2, transparent: true, opacity: 0.45 })); root.add(wire);
  var glow = new Mesh(new SphereGeometry(0.55, 32, 16), new MeshBasicMaterial({ color: ACC2, transparent: true, opacity: 0.35 })); root.add(glow);
  var ring = new Mesh(new TorusGeometry(2.7, 0.012, 8, 160), new MeshBasicMaterial({ color: ACC2, transparent: true, opacity: 0.35 })); ring.rotation.x = Math.PI / 2; root.add(ring);
  var ring2 = new Mesh(new TorusGeometry(2.2, 0.008, 8, 140), new MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.3 })); ring2.rotation.x = Math.PI / 2.4; root.add(ring2);
  var tiles = names.slice(0, 4).map(function (n, i) {
    var g = new Group();
    var b = new Mesh(new RoundedBoxGeometry(2.3, 1.27, 0.08, 4, 0.05), new MeshPhysicalMaterial({ color: 0x101a28, metalness: 0.3, roughness: 0.3, clearcoat: 1 }));
    g.add(b);
    var f = new Mesh(new PlaneGeometry(2.24, 1.22), new MeshBasicMaterial({ map: card('0' + (i + 1), n, '', 736, 400, {}), transparent: true, toneMapped: false }));
    f.position.z = 0.045; g.add(f);
    root.add(g); return g;
  });
  root.rotation.x = 0.18;
  s.run(function (t, st) {
    var a0 = t * 0.22 + st.prog * 2.2;
    tiles.forEach(function (g, i) {
      var a = a0 + i * Math.PI / 2;
      g.position.set(Math.cos(a) * 2.7, Math.sin(t * 0.9 + i) * 0.18, Math.sin(a) * 2.7);
      g.lookAt(s.camera.position.x, g.position.y, s.camera.position.z);
    });
    core.rotation.y = t * 0.3; core.rotation.x = t * 0.17; wire.rotation.y = -t * 0.2;
    glow.scale.setScalar(1 + Math.sin(t * 2) * 0.08);
    root.rotation.y = st.ptr.x * 0.25; root.rotation.x = 0.18 + st.ptr.y * 0.1;
  });
}

// ---------- How it works: a lit path through the four steps ----------
function pathScene(el) {
  var s = stage(el, new Vector3(0, 2.6, 10.8), new Vector3(0.3, 0.5, 0));
  var names = texts('.step h3'); if (names.length < 4) names = ['Demo', 'Setup', 'Branding', 'Launch'];
  var root = new Group(); s.scene.add(root);
  var P = [new Vector3(-3.6, -0.6, 1.2), new Vector3(-1.3, 0.2, -0.9), new Vector3(1.2, -0.3, 0.9), new Vector3(3.6, 0.8, -0.6)];
  var curve = new CatmullRomCurve3([new Vector3(-5, -1, 2)].concat(P, [new Vector3(5.2, 1.6, -1.2)]));
  root.add(new Mesh(new TubeGeometry(curve, 240, 0.03, 8), new MeshBasicMaterial({ color: 0x2a4a5e, transparent: true, opacity: 0.8 })));
  var lit = new Mesh(new TubeGeometry(curve, 240, 0.05, 8), new MeshBasicMaterial({ color: ACC2, toneMapped: false })); root.add(lit);
  lit.geometry.setDrawRange(0, 0);
  var nodes = P.map(function (p, i) {
    var g = new Group(); g.position.copy(p);
    var ball = new Mesh(new SphereGeometry(0.26, 32, 16), new MeshPhysicalMaterial({ color: 0x0f1a28, metalness: 0.5, roughness: 0.2, clearcoat: 1, emissive: ACC, emissiveIntensity: 0 }));
    g.add(ball);
    var halo = new Mesh(new TorusGeometry(0.42, 0.015, 8, 64), new MeshBasicMaterial({ color: ACC2, transparent: true, opacity: 0.5 })); g.add(halo);
    var lab = new Mesh(new PlaneGeometry(2.1, 1.05), new MeshBasicMaterial({ map: card('0' + (i + 1), names[i], '', 640, 320, {}), transparent: true, toneMapped: false }));
    lab.position.set(0, 0.95, 0); g.add(lab);
    root.add(g); return { g: g, ball: ball, halo: halo, lab: lab };
  });
  var pulse = new Mesh(new SphereGeometry(0.12, 16, 8), new MeshBasicMaterial({ color: 0xffffff })); root.add(pulse);
  root.scale.setScalar(0.82); root.position.x = 0.5;
  var total = lit.geometry.index ? lit.geometry.index.count : 0;
  s.run(function (t, st) {
    var p = MathUtils.clamp(0.12 + st.prog * 1.05, 0, 1);
    lit.geometry.setDrawRange(0, Math.floor(total * p / 6) * 6);
    var q = (t * 0.12) % 1; pulse.position.copy(curve.getPointAt(MathUtils.clamp(Math.min(q, p), 0, 0.995)));
    nodes.forEach(function (n, i) {
      var on = p > (i + 1) / (P.length + 1.2);
      n.ball.material.emissiveIntensity += ((on ? 1.4 : 0.05) - n.ball.material.emissiveIntensity) * 0.08;
      n.halo.rotation.x = t * 0.8 + i; n.halo.rotation.y = t * 0.6;
      n.lab.lookAt(s.camera.position); n.g.position.y = P[i].y + Math.sin(t + i) * 0.06;
    });
    root.rotation.y = st.ptr.x * 0.25 + Math.sin(t * 0.2) * 0.05; root.rotation.x = st.ptr.y * 0.06;
  });
}

// ---------- Contact / ICE: the real ZMARKET mark (same vector paths as the zmarket.info logo), extruded ----------
var MARK_D = ['M20 2L29 17H24L20 10L16 17H11Z', 'M8 22L10.5 26L4 37H9L12 41H-3Z', 'M32 22L43 41H28L31 37H36L29.5 26Z',
  'M14.5 19.5H28.5L19 32H29.5L26.5 36H10.5L20 23.5H12Z', 'M14.5 38.5H25.5L20 44Z'];
function markShape(d) {
  // the paths only use M, L, H and Z; y is flipped so the mark stands upright, centred on (20, 23)
  var sh = new Shape(), x = 0, y = 0, re = /([MLHZ])([^MLHZ]*)/g, m, first = true;
  while ((m = re.exec(d))) {
    var n = m[2].trim() ? m[2].trim().split(/[\s,]+/).map(Number) : [];
    if (m[1] === 'M') { x = n[0]; y = n[1]; sh.moveTo((x - 20) * 0.1, (23 - y) * 0.1); first = false; }
    else if (m[1] === 'L') { x = n[0]; y = n[1]; sh.lineTo((x - 20) * 0.1, (23 - y) * 0.1); }
    else if (m[1] === 'H') { x = n[0]; sh.lineTo((x - 20) * 0.1, (23 - y) * 0.1); }
    else sh.closePath();
  }
  return sh;
}
function logoScene(el) {
  var s = stage(el, new Vector3(0, 0, 10), new Vector3(0, 0, 0));
  var root = new Group(); s.scene.add(root);
  var face = new MeshPhysicalMaterial({ color: 0x007968, metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, emissive: 0x007968, emissiveIntensity: 0.15 });
  var side = new MeshPhysicalMaterial({ color: 0x04463a, metalness: 0.15, roughness: 0.35, clearcoat: 0.5, emissive: 0x032e26, emissiveIntensity: 0.5 });
  var parts = MARK_D.map(function (d) {
    var g = new ExtrudeGeometry(markShape(d), { depth: 0.38, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.035, bevelSegments: 5, curveSegments: 1 });
    g.translate(0, 0, -0.19); g.computeBoundingBox();
    var c = new Vector3(); g.boundingBox.getCenter(c);
    var mesh = new Mesh(g, [face, side]); root.add(mesh);
    var dir = new Vector3(c.x, c.y, 0); if (dir.lengthSq() < 0.01) dir.set(0, 0, 0); else dir.normalize();
    return { m: mesh, dir: dir };
  });
  // soft brand glow behind the mark
  var gc = document.createElement('canvas'); gc.width = gc.height = 256; var gx = gc.getContext('2d');
  var rg = gx.createRadialGradient(128, 128, 0, 128, 128, 128); rg.addColorStop(0, 'rgba(0,160,130,.45)'); rg.addColorStop(0.45, 'rgba(0,121,104,.14)'); rg.addColorStop(1, 'rgba(0,121,104,0)');
  gx.fillStyle = rg; gx.fillRect(0, 0, 256, 256); var gt = new CanvasTexture(gc); gt.colorSpace = SRGBColorSpace;
  var glow = new Mesh(new PlaneGeometry(6.2, 6.2), new MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false }));
  glow.position.z = -1.6; s.scene.add(glow);
  // orbiting sparks
  var N = 70, pos = new Float32Array(N * 3), seeds = [];
  for (var k = 0; k < N; k++) seeds.push([2.9 + Math.random() * 1.1, Math.random() * Math.PI * 2, MathUtils.randFloatSpread(2.6), 0.2 + Math.random() * 0.5]);
  var pg = new BufferGeometry(); pg.setAttribute('position', new Float32BufferAttribute(pos, 3));
  var pm = new PointsMaterial({ size: 0.07, map: glowDot(), transparent: true, depthWrite: false, blending: AdditiveBlending, color: ACC2 });
  s.scene.add(new Points(pg, pm));
  s.run(function (t, st) {
    var L = light();
    face.emissiveIntensity = L ? 0.1 : 0.35; side.emissiveIntensity = L ? 0.35 : 0.6; pm.opacity = L ? 0.55 : 0.9; glow.material.opacity = L ? 0.6 : 1;
    // the five pieces glide together as the block scrolls into view
    var a = reduce ? 1 : MathUtils.smoothstep(st.prog, 0.08, 0.42), off = 1 - a;
    parts.forEach(function (p, i) { p.m.position.set(p.dir.x * off * 1.6, p.dir.y * off * 1.6, off * (i % 2 ? 1.2 : -1.2)); p.m.rotation.z = off * (i % 2 ? 0.25 : -0.25); });
    root.rotation.y = st.ptr.x * 0.35 + Math.sin(t * 0.45) * 0.18;
    root.rotation.x = -st.ptr.y * 0.2 + Math.sin(t * 0.35) * 0.05;
    root.position.y = Math.sin(t * 0.9) * 0.08;
    for (var k = 0; k < N; k++) { var sd = seeds[k], an = sd[1] + t * sd[3] * 0.4; pos[k * 3] = Math.cos(an) * sd[0]; pos[k * 3 + 1] = sd[2] + Math.sin(t + k) * 0.05; pos[k * 3 + 2] = Math.sin(an) * sd[0] * 0.6 - 0.8; }
    pg.attributes.position.needsUpdate = true;
  });
}

var builders = { stack: stackScene, orbit: orbitScene, path: pathScene, logo: logoScene };
[].forEach.call(document.querySelectorAll('.s3d[data-scene]'), function (el) {
  if (el.dataset.ready) return; el.dataset.ready = '1';
  var b = builders[el.getAttribute('data-scene')];
  try { if (b) b(el); } catch (e) { /* keep the page usable without 3D */ }
});
