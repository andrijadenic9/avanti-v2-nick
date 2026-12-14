/* ==========================================================================
   "Plates & Orbits" — isometric geometry for the Home illustrations.

   Scenes are authored on a flat plane (x → right-down, y → left-down) and
   projected to screen space with a classic 30° isometric projection.
   Everything is computed as screen-space paths, so strokes stay crisp 1px
   and translucent (Glass) faces never double up.
   ========================================================================== */

export type Pt = readonly [number, number];

const COS = Math.cos(Math.PI / 6); // 0.866
const SIN = 0.5;

const r1 = (n: number) => Math.round(n * 10) / 10;

export type Scene = {
  /** Plane point (x, y) lifted by z → screen point. */
  p: (x: number, y: number, z?: number) => Pt;
  /** SVG matrix that "prints" plane-space content flat onto the plane at (x, y, z). */
  m: (x: number, y: number, z?: number, scale?: number) => string;
  /** Inverse: the plane point (x, y) whose projection at height z lands on screen (sx, sy). */
  at: (sx: number, sy: number, z?: number) => [number, number];
  /** Screen units per plane unit. */
  k: number;
};

export function scene(ox: number, oy: number, k = 1): Scene {
  const p = (x: number, y: number, z = 0): Pt => [
    r1(ox + (x - y) * COS * k),
    r1(oy + ((x + y) * SIN - z) * k),
  ];
  const m = (x: number, y: number, z = 0, scale = 1) => {
    const [tx, ty] = p(x, y, z);
    const a = r1(COS * k * scale * 1000) / 1000;
    const b = r1(SIN * k * scale * 1000) / 1000;
    return `matrix(${a} ${b} ${-a} ${b} ${tx} ${ty})`;
  };
  const at = (sx: number, sy: number, z = 0): [number, number] => {
    const u = (sx - ox) / (COS * k); // x − y
    const v = ((sy - oy) / k + z) / SIN; // x + y
    return [r1((u + v) / 2), r1((v - u) / 2)];
  };
  return { p, m, at, k };
}

/** Point a fraction `t` of the way from a to b (plane space). */
export function lerp(a: readonly [number, number], b: readonly [number, number], t: number): [number, number] {
  return [r1(a[0] + (b[0] - a[0]) * t), r1(a[1] + (b[1] - a[1]) * t)];
}

export function toPath(points: readonly Pt[], close = true): string {
  const first = points[0];
  if (!first) return "";
  const rest = points.slice(1);
  return `M${first[0]} ${first[1]}${rest.map(([x, y]) => `L${x} ${y}`).join("")}${close ? "Z" : ""}`;
}

/** Rounded rectangle outline on the plane, sampled clockwise. */
function roundedOutline(cx: number, cy: number, w: number, d: number, r: number, seg = 6) {
  const rr = Math.max(0, Math.min(r, w / 2, d / 2));
  const x1 = cx - w / 2;
  const x2 = cx + w / 2;
  const y1 = cy - d / 2;
  const y2 = cy + d / 2;
  const corners: [number, number, number][] = [
    [x1 + rr, y1 + rr, Math.PI],
    [x2 - rr, y1 + rr, Math.PI * 1.5],
    [x2 - rr, y2 - rr, 0],
    [x1 + rr, y2 - rr, Math.PI * 0.5],
  ];
  const out: [number, number][] = [];
  for (const [ccx, ccy, start] of corners) {
    for (let i = 0; i <= seg; i += 1) {
      const a = start + (i / seg) * (Math.PI / 2);
      out.push([ccx + rr * Math.cos(a), ccy + rr * Math.sin(a)]);
    }
  }
  return out;
}

export type PlateSpec = {
  /** Plane-space center. */
  x: number;
  y: number;
  /** Elevation of the top face. */
  z?: number;
  /** Footprint (plane units). */
  w: number;
  d: number;
  /** Thickness (plane units, extruded downwards). */
  t?: number;
  /** Corner radius (plane units). */
  r?: number;
};

export type PlateGeometry = {
  /** Top face. */
  top: string;
  /** Visible side band (front silhouette between top and bottom edge). */
  side: string;
  /** Lower edge of the side band (open path) — for a fine edge stroke. */
  edge: string;
  /** Screen-space center of the top face. */
  center: Pt;
};

/** A rounded, extruded iso plate: top face + a single front side band. */
export function plate(s: Scene, { x, y, z = 0, w, d, t = 6, r = 8 }: PlateSpec): PlateGeometry {
  const ring = roundedOutline(x, y, w, d, r).map(([px, py]) => s.p(px, py, z));
  let left = 0;
  let right = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  ring.forEach(([sx], i) => {
    if (sx < minX) [minX, left] = [sx, i];
    if (sx > maxX) [maxX, right] = [sx, i];
  });

  // The two chains between the extremes; the front one has the larger y.
  const walk = (from: number, to: number, step: 1 | -1) => {
    const chain: Pt[] = [];
    for (let i = from; ; i = (i + step + ring.length) % ring.length) {
      const pt = ring[i];
      if (pt) chain.push(pt);
      if (i === to) break;
    }
    return chain;
  };
  const a = walk(left, right, 1);
  const b = walk(left, right, -1);
  const maxY = (c: Pt[]) => Math.max(...c.map(([, py]) => py));
  const front = maxY(a) >= maxY(b) ? a : b;

  const drop = t * s.k;
  const lower = front.map(([px, py]): Pt => [px, r1(py + drop)]);
  return {
    top: toPath(ring),
    side: toPath([...front, ...[...lower].reverse()]),
    edge: toPath(lower, false),
    center: s.p(x, y, z),
  };
}

/** Screen-space ellipse of a plane circle (radius R) centred at (x, y, z). */
export function orbit(s: Scene, x: number, y: number, z: number, radius: number) {
  const [cx, cy] = s.p(x, y, z);
  return { cx, cy, rx: r1(radius * 1.2247 * s.k), ry: r1(radius * 0.7071 * s.k) };
}

/** Arc of a plane circle (degrees, 0° = plane +x), projected to an open screen path. */
export function arc(
  s: Scene,
  cx: number,
  cy: number,
  z: number,
  radius: number,
  from: number,
  to: number,
  seg = 10,
): string {
  const pts: Pt[] = [];
  for (let i = 0; i <= seg; i += 1) {
    const [x, y] = polar(cx, cy, radius, from + ((to - from) * i) / seg);
    pts.push(s.p(x, y, z));
  }
  return toPath(pts, false);
}

/** Plane point on a circle — `angle` in degrees, 0° = plane +x. */
export function polar(cx: number, cy: number, radius: number, angle: number): [number, number] {
  const a = (angle * Math.PI) / 180;
  return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
}

/**
 * Orthogonal plane link a → b (first along x, then y) with a rounded elbow,
 * projected to a screen path. Straight when the points share an axis.
 */
export function elbow(
  s: Scene,
  a: readonly [number, number],
  b: readonly [number, number],
  z = 0,
  radius = 10,
): string {
  const [ax, ay] = a;
  const [bx, by] = b;
  if (ax === bx || ay === by) return toPath([s.p(ax, ay, z), s.p(bx, by, z)], false);
  const rr = Math.min(radius, Math.abs(bx - ax) / 2, Math.abs(by - ay) / 2);
  const sx = Math.sign(bx - ax);
  const sy = Math.sign(by - ay);
  const p1 = s.p(bx - sx * rr, ay, z);
  const corner = s.p(bx, ay, z);
  const p2 = s.p(bx, ay + sy * rr, z);
  const [x0, y0] = s.p(ax, ay, z);
  const [x3, y3] = s.p(bx, by, z);
  return `M${x0} ${y0}L${p1[0]} ${p1[1]}Q${corner[0]} ${corner[1]} ${p2[0]} ${p2[1]}L${x3} ${y3}`;
}

/** Straight screen path between two plane points (optionally at different heights). */
export function line(
  s: Scene,
  a: readonly [number, number, number?],
  b: readonly [number, number, number?],
): string {
  return toPath([s.p(a[0], a[1], a[2] ?? 0), s.p(b[0], b[1], b[2] ?? 0)], false);
}

/** Convert a screen point to percentages of a viewBox (for HTML overlays). */
export function pct([x, y]: Pt, width: number, height: number) {
  return { left: `${r1((x / width) * 100)}%`, top: `${r1((y / height) * 100)}%` };
}
