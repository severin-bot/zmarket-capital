// The ZMARKET mark as three.js shapes: the exact vector paths of the zmarket.info logo (viewBox units, scaled 0.1, y up, centred).
import { Shape } from 'three';
export var MARK_D = ['M20 2L29 17H24L20 10L16 17H11Z', 'M8 22L10.5 26L4 37H9L12 41H-3Z', 'M32 22L43 41H28L31 37H36L29.5 26Z',
  'M14.5 19.5H28.5L19 32H29.5L26.5 36H10.5L20 23.5H12Z', 'M14.5 38.5H25.5L20 44Z'];
export function markShape(d) {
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

// The original glowing ZMARKET mark (the logo in the site header), built as a stack of image layers:
// the front layer is the artwork itself, the layers behind it are tinted darker, so it reads as a solid,
// extruded object when it turns. Returns { group, front, layers, glow }.
import { Group, Mesh, PlaneGeometry, MeshBasicMaterial, TextureLoader, SRGBColorSpace, AdditiveBlending, CanvasTexture, Color, DoubleSide } from 'three';
export function glowMark(height, onReady) {
  var group = new Group(), W = height * 382 / 323, layers = [];
  var tex = new TextureLoader().load('/img/zmarket-mark-glow.webp', function () { if (onReady) onReady(); });
  tex.colorSpace = SRGBColorSpace; tex.anisotropy = 8;
  var geo = new PlaneGeometry(W, height), N = 14, depth = height * 0.075;
  for (var i = N; i >= 0; i--) {
    var k = i / N;
    var mat = new MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false, alphaTest: i ? 0.35 : 0.02,
      color: i ? new Color().setRGB(0.05 + 0.12 * (1 - k), 0.32 + 0.22 * (1 - k), 0.36 + 0.24 * (1 - k)) : new Color(1, 1, 1) });
    var m = new Mesh(geo, mat); m.position.z = -k * depth; m.renderOrder = N - i; group.add(m); layers.push(m);
  }
  // soft cyan halo behind
  var c = document.createElement('canvas'); c.width = c.height = 256; var x = c.getContext('2d');
  var g = x.createRadialGradient(128, 128, 0, 128, 128, 126); g.addColorStop(0, 'rgba(60,230,240,.38)'); g.addColorStop(0.45, 'rgba(30,170,200,.1)'); g.addColorStop(1, 'rgba(30,170,200,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256); var gt = new CanvasTexture(c); gt.colorSpace = SRGBColorSpace;
  var glow = new Mesh(new PlaneGeometry(height * 1.7, height * 1.7), new MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, toneMapped: false }));
  glow.position.z = -depth - 0.4; glow.renderOrder = -1; group.add(glow);
  return { group: group, front: layers[layers.length - 1], layers: layers, glow: glow };
}
