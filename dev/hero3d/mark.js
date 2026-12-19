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
