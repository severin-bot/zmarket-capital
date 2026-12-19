// Home hero 3D scene: a laptop and a phone showing the ZMARKET product, lit like a studio shot.
// Build: cd dev/hero3d && npm i && npm run build  (writes /hero3d.js, loaded lazily by fx3d.js)
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial,
  MeshBasicMaterial, PlaneGeometry, CylinderGeometry, TextureLoader, CanvasTexture, SRGBColorSpace,
  ACESFilmicToneMapping, PMREMGenerator, DirectionalLight, PointLight, Color, Vector2, MathUtils
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ExtrudeGeometry, Vector3 } from 'three';
import { MARK_D, markShape } from './mark.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

(function () {
  var box = document.querySelector('.hero .hv');
  if (!box || box.dataset.h3d) return;
  box.dataset.h3d = '1';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.innerWidth < 760;

  var canvas = document.createElement('canvas');
  canvas.className = 'hv3d';
  canvas.setAttribute('aria-hidden', 'true');
  box.appendChild(canvas);

  var renderer;
  try {
    renderer = new WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { canvas.remove(); return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  var scene = new Scene();
  var pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();

  var camera = new PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 1.9, 8.9);

  var key = new DirectionalLight(0xffffff, 1.3); key.position.set(-4, 6, 5); scene.add(key);
  var rim = new PointLight(0x3ee0a8, 40, 14, 1.6); rim.position.set(3.4, 2.6, -2.2); scene.add(rim);
  var fill = new PointLight(0x6b7cff, 18, 14, 1.6); fill.position.set(-4, 0.6, 2.5); scene.add(fill);

  var loader = new TextureLoader();
  function tex(url, done) {
    return loader.load(url, function (t) { t.colorSpace = SRGBColorSpace; t.anisotropy = 8; if (done) done(); });
  }

  // materials
  var alu = new MeshPhysicalMaterial({ color: 0x2a2f38, metalness: 0.9, roughness: 0.32, clearcoat: 0.4, clearcoatRoughness: 0.25 });
  var aluLight = new MeshPhysicalMaterial({ color: 0x3a414d, metalness: 0.85, roughness: 0.38 });
  var black = new MeshStandardMaterial({ color: 0x07090d, metalness: 0.3, roughness: 0.55 });
  var glass = new MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: 0.05, transparent: true, opacity: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 });

  var pending = 2;
  function ready() { if (--pending === 0) { box.classList.add('hv3d-on'); if (!running) frame(performance.now()); } }

  var root = new Group(); scene.add(root);

  // ----- the ZMARKET mark behind the devices: its five pieces fly together once during the intro -----
  var markG = new Group(); markG.position.set(0.1, 2.5, -1.4); markG.scale.setScalar(0.3); scene.add(markG);
  var mFace = new MeshPhysicalMaterial({ color: 0x007968, metalness: 0.3, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, emissive: 0x007968, emissiveIntensity: 0.3 });
  var mSide = new MeshPhysicalMaterial({ color: 0x04463a, metalness: 0.15, roughness: 0.35, emissive: 0x032e26, emissiveIntensity: 0.6 });
  var mParts = MARK_D.map(function (d, i) {
    var g = new ExtrudeGeometry(markShape(d), { depth: 0.34, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.03, bevelSegments: 4, curveSegments: 1 });
    g.translate(0, 0, -0.17); g.computeBoundingBox(); var c = new Vector3(); g.boundingBox.getCenter(c);
    var mesh = new Mesh(g, [mFace, mSide]); markG.add(mesh);
    var dir = c.lengthSq() < 0.01 ? new Vector3(0, -1, 0) : c.clone().setZ(0).normalize();
    return { m: mesh, dir: dir, delay: [0.1, 0.25, 0.25, 0, 0.4][i] };
  });

  // ----- laptop -----
  var laptop = new Group(); root.add(laptop);
  var W = 3.6, D = 2.4;
  var base = new Mesh(new RoundedBoxGeometry(W, 0.12, D, 4, 0.06), alu);
  base.position.y = 0.06; laptop.add(base);
  // keyboard deck + trackpad
  var deck = new Mesh(new PlaneGeometry(W * 0.86, D * 0.42), new MeshStandardMaterial({ map: keyboardTex(), roughness: 0.8, metalness: 0.2 }));
  deck.rotation.x = -Math.PI / 2; deck.position.set(0, 0.121, -0.32); laptop.add(deck);
  var pad = new Mesh(new RoundedBoxGeometry(W * 0.36, 0.004, D * 0.3, 2, 0.002), aluLight);
  pad.position.set(0, 0.122, 0.62); laptop.add(pad);

  var hinge = new Group(); hinge.position.set(0, 0.12, -D / 2 + 0.04); laptop.add(hinge);
  var lidH = W / 1.6 * 1.0 + 0.16;
  var lid = new Mesh(new RoundedBoxGeometry(W, lidH, 0.07, 4, 0.03), alu);
  lid.position.set(0, lidH / 2, -0.035); hinge.add(lid);
  var bezel = new Mesh(new PlaneGeometry(W - 0.08, lidH - 0.08), black);
  bezel.position.set(0, lidH / 2, 0.0005); hinge.add(bezel);
  var sw = W - 0.22, sh = sw / 1.6;
  var screen = new Mesh(new PlaneGeometry(sw, sh), new MeshBasicMaterial({ map: tex('/img/product/desk-explore.webp', ready), toneMapped: false }));
  screen.position.set(0, lidH / 2 + 0.02, 0.002); hinge.add(screen);
  var gl1 = new Mesh(new PlaneGeometry(sw, sh), glass); gl1.position.set(0, lidH / 2 + 0.02, 0.004); hinge.add(gl1);
  laptop.position.set(-0.35, 0, -0.2);
  laptop.rotation.y = 0.42;

  // ----- phone -----
  var phone = new Group(); root.add(phone);
  var pw = 0.98, ph = pw * 2.06;
  var body = new Mesh(new RoundedBoxGeometry(pw, ph, 0.1, 6, 0.12), alu); phone.add(body);
  var pf = new Mesh(new RoundedBoxGeometry(pw - 0.02, ph - 0.02, 0.004, 6, 0.1), black); pf.position.z = 0.05; phone.add(pf);
  var psw = pw - 0.1, psh = psw / (390 / 844);
  if (psh > ph - 0.1) { psh = ph - 0.1; psw = psh * (390 / 844); }
  var pscreen = new Mesh(new PlaneGeometry(psw, psh), new MeshBasicMaterial({ map: tex('/img/product/mob-market.webp', ready), toneMapped: false }));
  pscreen.position.z = 0.0535; phone.add(pscreen);
  var gl2 = new Mesh(new PlaneGeometry(psw, psh), glass); gl2.position.z = 0.055; phone.add(gl2);
  phone.position.set(1.7, 1.0, 1.0);
  phone.rotation.set(-0.06, -0.38, 0.04);

  // ----- outcome coins -----
  function coin(label, color, x, y, z) {
    var g = new Group();
    var face = new MeshPhysicalMaterial({ map: coinTex(label, color), metalness: 0.15, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
    var edge = new MeshPhysicalMaterial({ color: color, metalness: 0.9, roughness: 0.25 });
    var m = new Mesh(new CylinderGeometry(0.36, 0.36, 0.08, 48), [edge, face, face]);
    m.rotation.x = Math.PI / 2; g.add(m);
    g.position.set(x, y, z); root.add(g); return g;
  }
  var yes = coin('YES', '#3ee0a8', -1.75, 3.05, -0.9);
  var no = coin('NO', '#ff6b7a', 1.95, 3.15, -1.4);

  // soft contact shadow
  var sh0 = new Mesh(new PlaneGeometry(7.5, 4.2), new MeshBasicMaterial({ map: shadowTex(), transparent: true, depthWrite: false, opacity: 0.85 }));
  sh0.rotation.x = -Math.PI / 2; sh0.position.set(0.2, -0.005, 0.2); root.add(sh0);

  root.position.y = -0.75;

  // ----- textures drawn on canvas -----
  function keyboardTex() {
    var c = document.createElement('canvas'); c.width = 1024; c.height = 400; var x = c.getContext('2d');
    x.fillStyle = '#1a1e25'; x.fillRect(0, 0, 1024, 400);
    var rows = [14, 14, 13, 12, 10], kw = 1024 / 14.6;
    for (var r = 0; r < 5; r++) for (var k = 0; k < rows[r]; k++) {
      var off = (14 - rows[r]) * kw / 2, w = kw - 8, X = off + k * kw + 4 + 14, Y = 18 + r * 74;
      if (r === 4 && k === 4) { w = kw * 3 - 8; }
      if (r === 4 && k > 4) X += kw * 2;
      x.fillStyle = '#0b0d11'; roundRect(x, X, Y, w, 62, 8); x.fill();
    }
    var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  }
  function coinTex(label, color) {
    var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
    var g = x.createRadialGradient(100, 90, 10, 128, 128, 130); g.addColorStop(0, '#ffffff'); g.addColorStop(0.15, color); g.addColorStop(1, '#0b1a14');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 6; x.beginPath(); x.arc(128, 128, 104, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#04130d'; x.font = '800 64px Inter, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.save(); x.translate(128, 132); x.scale(1, 1); x.fillText(label, 0, 0); x.restore();
    var t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.center.set(0.5, 0.5); t.rotation = Math.PI / 2; return t;
  }
  function shadowTex() {
    var c = document.createElement('canvas'); c.width = 256; c.height = 128; var x = c.getContext('2d');
    var g = x.createRadialGradient(128, 64, 4, 128, 64, 120); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(0.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.scale(1, 0.5); x.fillStyle = g; x.translate(0, 64); x.fillRect(0, -64, 256, 256); x.restore();
    return new CanvasTexture(c);
  }
  function roundRect(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }

  // ----- sizing -----
  function size() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = (window.innerWidth < 760 || camera.aspect < 1.05) ? 38 : 28;
    camera.updateProjectionMatrix();
  }
  size();
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(canvas); else addEventListener('resize', size);

  // ----- interaction -----
  var ptr = new Vector2(), ptrS = new Vector2();
  box.closest('.hero').addEventListener('pointermove', function (e) {
    ptr.set(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
  }, { passive: true });
  var heroEl = box.closest('.hero'), scrollP = 0, scrollS = 0;
  function onScroll() { var r = heroEl.getBoundingClientRect(); scrollP = MathUtils.clamp(-r.top / Math.max(1, r.height), 0, 1); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ----- loop -----
  var t0 = performance.now(), running = false, visible = true, raf = 0;
  var light = function () { return document.documentElement.getAttribute('data-theme') === 'light'; };
  var COARSE30 = window.matchMedia && matchMedia('(pointer:coarse)').matches, lastF = 0; // phones: ~30 fps saves battery and keeps scrolling smooth
  function frame(now) {
    if (COARSE30 && now - lastF < 30) { if (running) raf = requestAnimationFrame(frame); return; } lastF = now;
    raf = 0;
    var t = (now - t0) / 1000;
    var intro = reduce ? 1 : MathUtils.clamp((t - 0.25) / 1.7, 0, 1);
    var e = 1 - Math.pow(1 - intro, 3);
    // lid opens from almost closed to ~104 degrees
    hinge.rotation.x = MathUtils.lerp(-1.45, -0.1, e);
    root.rotation.y = MathUtils.lerp(-0.5, 0, e);
    root.position.z = MathUtils.lerp(-1.2, 0, e);
    phone.position.x = MathUtils.lerp(2.9, 1.7, e);

    ptrS.lerp(ptr, 0.06); scrollS += (scrollP - scrollS) * 0.08;
    root.rotation.y += ptrS.x * 0.22 + scrollS * 0.55;
    root.rotation.x = ptrS.y * 0.06 + scrollS * 0.18;
    camera.position.y = 1.9 - scrollS * 0.8;
    camera.position.z = 8.9 - scrollS * 1.2;
    camera.lookAt(0, 0.45 - scrollS * 0.3, 0);
    hinge.rotation.x -= scrollS * 0.35 * e; // lid closes a little as you scroll on

    if (!reduce) {
      phone.position.y = 1.0 + Math.sin(t * 0.9) * 0.08;
      phone.rotation.z = 0.04 + Math.sin(t * 0.7) * 0.02;
      yes.position.y = 3.05 + Math.sin(t * 1.1) * 0.12; yes.rotation.y = 0.35 + Math.sin(t * 0.8) * 0.55; yes.rotation.x = 0.2;
      no.position.y = 3.15 + Math.sin(t * 1.1 + 2) * 0.12; no.rotation.y = -0.35 + Math.sin(t * 0.7 + 1) * 0.55; no.rotation.x = 0.2;
      yes.scale.setScalar(e); no.scale.setScalar(e);
    }

    // mark assembles in the first ~2 s, then floats gently
    mParts.forEach(function (p) {
      var k = reduce ? 1 : MathUtils.clamp((t - 0.15 - p.delay) / 1.5, 0, 1), q = 1 - Math.pow(1 - k, 4), off = 1 - q;
      p.m.position.set(p.dir.x * off * 9, p.dir.y * off * 9, off * 6);
      p.m.rotation.set(off * 1.2, off * (p.dir.x > 0 ? -1.6 : 1.6), off * 0.8);
    });
    markG.rotation.y = ptrS.x * 0.25 + (reduce ? 0 : Math.sin(t * 0.35) * 0.12);
    markG.rotation.x = ptrS.y * 0.08;
    markG.position.y = 2.5 + (reduce ? 0 : Math.sin(t * 0.6) * 0.06);
    mFace.emissiveIntensity = light() ? 0.15 : 0.35;
    renderer.toneMappingExposure = light() ? 1.15 : 1.05;
    sh0.material.opacity = light() ? 0.45 : 0.85;
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(box);
  }
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  if (reduce) { frame(performance.now()); setTimeout(function(){frame(performance.now());}, 600); } else start();
})();
