import * as THREE from "three";

export const PARTS = 12;

type Sample = (r: () => number, out: Float32Array) => void;
type Primitive = { count: number; sample: Sample; part: number; accent: boolean; size: number };
export type Solid = { geometry: THREE.BufferGeometry; matrix: THREE.Matrix4; part: number };
type V3 = [number, number, number];
type Opts = { part?: number; accent?: boolean; size?: number };
type FillOpts = Opts & { fill?: number; edge?: number; solid?: boolean };

export type Cloud = {
  /** x, y, z y número de pieza de cada punto */
  position: Float32Array;
  normal: Int8Array;
  /** Tamaño del punto: 0 lo oculta y en negativo usa el color de acento */
  style: Float32Array;
  solids: Solid[];
};

export function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function transform(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(1, 1, 1),
  );
}

const LINE = 620;
const light = new THREE.Vector3(-0.45, 0.75, 0.5).normalize();

/** Dibuja con puntos: las líneas marcan la forma y el punteado de las caras da el sombreado. */
export class Kit {
  private primitives: Primitive[] = [];
  private solids: Solid[] = [];
  private matrix = new THREE.Matrix4();

  constructor(private dark: boolean) {}

  within(matrix: THREE.Matrix4, draw: () => void) {
    const previous = this.matrix;
    this.matrix = previous.clone().multiply(matrix);
    draw();
    this.matrix = previous;
  }

  private add(count: number, sample: Sample, { part = 0, accent = false, size = 1 }: Opts) {
    const m = this.matrix;
    const p = new THREE.Vector3();
    const n = new THREE.Vector3();
    this.primitives.push({
      count, part, accent, size,
      sample: (r, out) => {
        sample(r, out);
        p.set(out[0], out[1], out[2]).applyMatrix4(m);
        n.set(out[3], out[4], out[5]).transformDirection(m);
        out.set([p.x, p.y, p.z]);
        if (out[3] || out[4] || out[5]) out.set([n.x, n.y, n.z], 3);
      },
    });
  }

  solid(geometry: THREE.BufferGeometry, part = 0, local = new THREE.Matrix4()) {
    this.solids.push({ geometry, part, matrix: this.matrix.clone().multiply(local) });
  }

  /** Sobre papel se puntea la sombra; sobre negro, la luz. */
  private shade(x: number, y: number, z: number) {
    const lit = new THREE.Vector3(x, y, z).transformDirection(this.matrix).dot(light) * 0.5 + 0.5;
    return 0.15 + 1.1 * (this.dark ? lit * lit : (1 - lit) ** 1.5);
  }

  path(at: (t: number) => V3, length: number, o: Opts & { width?: number; weight?: number } = {}) {
    const w = o.width ?? 0.018;
    this.add(length * LINE * (o.weight ?? 1), (r, out) => {
      const [x, y, z] = at(r());
      out.set([x + (r() - 0.5) * w, y + (r() - 0.5) * w, z + (r() - 0.5) * w, 0, 0, 0]);
    }, o);
  }

  line(a: V3, b: V3, o: Opts & { width?: number; weight?: number } = {}) {
    this.path((t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
      Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), o);
  }

  /** Cuadrilátero a, b, c, d en sentido antihorario visto desde fuera. */
  quad(a: V3, b: V3, c: V3, d: V3, { fill = 1, edge = 1, ...o }: FillOpts = {}) {
    const [A, B, C, D] = [a, b, c, d].map((v) => new THREE.Vector3(...v));
    const n = B.clone().sub(A).cross(D.clone().sub(A)).normalize();
    const area = B.clone().sub(A).cross(C.clone().sub(A)).length() / 2 + C.clone().sub(A).cross(D.clone().sub(A)).length() / 2;
    const p = new THREE.Vector3();
    const q = new THREE.Vector3();
    if (fill) this.add(area * 2600 * fill * this.shade(n.x, n.y, n.z), (r, out) => {
      const u = r();
      p.lerpVectors(A, B, u).lerp(q.lerpVectors(D, C, u), r());
      out.set([p.x, p.y, p.z, n.x, n.y, n.z]);
    }, o);
    if (edge) for (const [s, e] of [[A, B], [B, C], [C, D], [D, A]]) {
      this.add(s.distanceTo(e) * LINE * edge * 0.6, (r, out) => {
        p.lerpVectors(s, e, r());
        const j = () => (r() - 0.5) * 0.014;
        out.set([p.x + j(), p.y + j(), p.z + j(), n.x, n.y, n.z]);
      }, o);
    }
  }

  box([x, y, z]: V3, [w, h, d]: V3, o: FillOpts = {}) {
    const [a, b, c] = [w / 2, h / 2, d / 2];
    const v = (i: number, j: number, k: number): V3 => [x + i * a, y + j * b, z + k * c];
    this.quad(v(-1, -1, 1), v(1, -1, 1), v(1, 1, 1), v(-1, 1, 1), o);
    this.quad(v(1, -1, -1), v(-1, -1, -1), v(-1, 1, -1), v(1, 1, -1), o);
    this.quad(v(1, -1, 1), v(1, -1, -1), v(1, 1, -1), v(1, 1, 1), o);
    this.quad(v(-1, -1, -1), v(-1, -1, 1), v(-1, 1, 1), v(-1, 1, -1), o);
    this.quad(v(-1, 1, 1), v(1, 1, 1), v(1, 1, -1), v(-1, 1, -1), o);
    this.quad(v(-1, -1, -1), v(1, -1, -1), v(1, -1, 1), v(-1, -1, 1), o);
    if (o.solid !== false) {
      const s = (v: number) => Math.max(v - 0.03, v * 0.6);
      this.solid(new THREE.BoxGeometry(s(w), s(h), s(d)), o.part, transform(x, y, z));
    }
  }

  /** Volumen a lo largo de x a partir de secciones rectangulares [x, y, z, alto, fondo]. */
  loft(sections: [number, number, number, number, number][], o: FillOpts = {}) {
    for (let i = 0; i < sections.length - 1; i++) {
      const corner = (s: number, j: number, k: number): V3 => {
        const [x, y, z, h, d] = sections[s];
        return [x, y + (j * h) / 2, z + (k * d) / 2];
      };
      const [s, e] = [i, i + 1];
      this.quad(corner(s, -1, 1), corner(e, -1, 1), corner(e, 1, 1), corner(s, 1, 1), o);
      this.quad(corner(e, -1, -1), corner(s, -1, -1), corner(s, 1, -1), corner(e, 1, -1), o);
      this.quad(corner(s, 1, 1), corner(e, 1, 1), corner(e, 1, -1), corner(s, 1, -1), o);
      const [a, b] = [sections[s], sections[e]];
      const g = new THREE.BoxGeometry(b[0] - a[0], 1, 1);
      const pos = g.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const t = pos.getX(v) < 0 ? a : b;
        pos.setXYZ(v, t[0], t[1] + pos.getY(v) * (t[3] - 0.03), t[2] + pos.getZ(v) * (t[4] - 0.03));
      }
      this.solid(g, o.part);
    }
  }

  ellipsoid([x, y, z]: V3, [a, b, c]: V3, { fill = 1, solid = true, ...o }: FillOpts = {}) {
    const n = new THREE.Vector3();
    this.add(((a * b + b * c + a * c) / 3) * 4 * Math.PI * 2600 * fill * 0.62, (r, out) => {
      do {
        const u = r() * 2 - 1;
        const t = r() * Math.PI * 2;
        const s = Math.sqrt(1 - u * u);
        n.set(s * Math.cos(t), u, s * Math.sin(t));
      } while (r() * 1.3 > this.shade(n.x, n.y, n.z));
      out.set([x + n.x * a, y + n.y * b, z + n.z * c, n.x, n.y, n.z]);
    }, o);
    if (solid) {
      const g = new THREE.SphereGeometry(1, 24, 16);
      g.scale(a * 0.96, b * 0.96, c * 0.96);
      this.solid(g, o.part, transform(x, y, z));
    }
  }

  /** Cilindro (o cono truncado) entre a y b. */
  tube(a: V3, b: V3, ra: number, rb = ra, { fill = 1, edge = 1, solid = true, ...o }: FillOpts = {}) {
    const A = new THREE.Vector3(...a);
    const axis = new THREE.Vector3(...b).sub(A);
    const length = axis.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.clone().normalize());
    const middle = A.clone().addScaledVector(axis, 0.5);
    this.within(new THREE.Matrix4().compose(middle, q, new THREE.Vector3(1, 1, 1)), () => {
      const radius = (t: number) => ra + (rb - ra) * t;
      if (fill) this.add(Math.PI * (ra + rb) * length * 2600 * fill * 0.62, (r, out) => {
        let t;
        do t = r() * Math.PI * 2;
        while (r() * 1.3 > this.shade(Math.cos(t), 0, Math.sin(t)));
        const h = r();
        out.set([Math.cos(t) * radius(h), (h - 0.5) * length, Math.sin(t) * radius(h), Math.cos(t), 0, Math.sin(t)]);
      }, o);
      for (const end of [0, 1]) {
        const R = radius(end);
        const ny = end ? 1 : -1;
        if (fill) this.add(Math.PI * R * R * 2600 * fill * this.shade(0, ny, 0), (r, out) => {
          const t = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * R;
          out.set([Math.cos(t) * d, (end - 0.5) * length, Math.sin(t) * d, 0, ny, 0]);
        }, o);
        if (edge) this.add(2 * Math.PI * R * LINE * edge, (r, out) => {
          const t = r() * Math.PI * 2;
          const d = R + (r() - 0.5) * 0.014;
          out.set([Math.cos(t) * d, (end - 0.5) * length, Math.sin(t) * d, 0, ny, 0]);
        }, o);
      }
      if (solid) this.solid(new THREE.CylinderGeometry(rb * 0.95, ra * 0.95, length - 0.03, 28), o.part);
    });
  }

  /** Pasa a puntos lo que se pinte en un canvas de w x h unidades, mirando a +z. */
  drawing(w: number, h: number, draw: (c: CanvasRenderingContext2D, W: number, H: number) => void, o: Opts & { density?: number } = {}) {
    const W = 360;
    const H = Math.round((W * h) / w);
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const c = canvas.getContext("2d", { willReadFrequently: true })!;
    draw(c, W, H);
    const { data } = c.getImageData(0, 0, W, H);
    const pixels: number[] = [];
    for (let i = 0; i < W * H; i++) if (data[i * 4 + 3] > 90) pixels.push(i);
    if (!pixels.length) return;
    this.add((pixels.length / (W * H)) * w * h * 5200 * (o.density ?? 1), (r, out) => {
      const i = pixels[Math.floor(r() * pixels.length)];
      out.set([(((i % W) + r()) / W - 0.5) * w, (0.5 - (Math.floor(i / W) + r()) / H) * h, 0, 0, 0, 1]);
    }, o);
  }

  /** Muestreo libre, para formas que no son una primitiva. */
  custom(count: number, sample: Sample, o: Opts = {}) {
    this.add(count, sample, o);
  }

  build(total: number): Cloud {
    const r = random(11);
    const wanted = this.primitives.reduce((sum, p) => sum + p.count, 0);
    const scale = Math.min(1, total / wanted);
    const order = new Uint32Array(total).map((_, i) => i);
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const cloud: Cloud = {
      position: new Float32Array(total * 4),
      normal: new Int8Array(total * 4),
      style: new Float32Array(total),
      solids: this.solids,
    };
    // Con menos puntos (móvil) cada uno se dibuja algo mayor para que la forma no se vacíe
    const grow = Math.min(1.35, scale ** -0.25);
    const out = new Float32Array(6);
    let used = 0;
    for (const p of this.primitives) {
      for (let k = Math.round(p.count * scale); k > 0 && used < total; k--) {
        const i = order[used++];
        p.sample(r, out);
        cloud.position.set([out[0], out[1], out[2], p.part], i * 4);
        cloud.normal.set([out[3] * 127, out[4] * 127, out[5] * 127, 0], i * 4);
        cloud.style[i] = p.size * grow * (p.accent ? -1 : 1);
      }
    }
    // Los que sobran esperan ocultos dentro del objeto y solo se ven durante la transición
    while (used < total) {
      const i = order[used++];
      cloud.position.set([(r() - 0.5) * 3, r() * 3, (r() - 0.5) * 1.5, 0], i * 4);
    }
    return cloud;
  }
}
