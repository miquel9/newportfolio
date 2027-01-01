import * as THREE from "three";
import type { StopId } from "@/content/site";
import { Kit, random, transform, type Cloud } from "./kit";

type V3 = [number, number, number];
type Animate = (t: number, parts: THREE.Matrix4[]) => void;
type Model = { dark: boolean; draw: (k: Kit) => void; animate?: Animate };

const place = (m: THREE.Matrix4, x: number, y: number, z: number, rz = 0) => m.copy(transform(x, y, z, 0, 0, rz));

// Kinema Nexus: una persona mueve el brazo y el UR5 repite los mismos ángulos
const SHOULDER: V3 = [-0.95, 2.12, 0.12];
const ROBOT: V3 = [1.45, 0.62, 0];
const [UPPER, FORE, LINK1, LINK2] = [0.78, 0.8, 1.35, 1.15];

const kinema: Model = {
  dark: false,
  draw(k) {
    const x = -1.65;
    k.ellipsoid([x, 2.98, 0], [0.37, 0.47, 0.4]);
    k.tube([x, 2.3, 0], [x, 2.62, 0], 0.17, 0.15, { edge: 0 });
    k.ellipsoid([x, 2.02, 0], [0.8, 0.36, 0.3]);
    k.tube([x, 0.05, 0], [x, 2.05, 0], 0.46, 0.62);
    k.tube([x - 0.72, 2.1, 0], [x - 0.86, 1.35, 0.05], 0.16, 0.13, { edge: 0 });
    k.tube([x - 0.86, 1.35, 0.05], [x - 0.8, 0.62, 0.2], 0.13, 0.1, { edge: 0 });
    const arm = (part: number, length: number, r0: number, r1: number) => {
      k.tube([0, 0, 0], [length, 0, 0], r0, r1, { part, edge: 0 });
      k.line([0, 0, r0 + 0.05], [length, 0, r1 + 0.05], { part, accent: true, width: 0.035, weight: 2 });
      k.ellipsoid([0, 0, r0 + 0.05], [0.085, 0.085, 0.085], { part, accent: true, fill: 2.5 });
    };
    arm(1, UPPER, 0.17, 0.13);
    arm(2, FORE, 0.13, 0.09);
    k.ellipsoid([FORE + 0.1, 0, 0], [0.16, 0.12, 0.09], { part: 2 });
    k.ellipsoid([FORE, 0, 0.16], [0.085, 0.085, 0.085], { part: 2, accent: true, fill: 2.5 });

    const [rx, ry] = ROBOT;
    k.tube([rx, 0, 0], [rx, 0.14, 0], 0.52);
    k.tube([rx, 0.14, 0], [rx, ry - 0.02, 0], 0.25);
    const link = (part: number, length: number, r: number) => {
      k.tube([0, 0, -0.27], [0, 0, 0.27], r * 1.55, r * 1.55, { part });
      k.tube([r, 0, 0], [length - r, 0, 0], r, r * 0.9, { part });
      for (const s of [0.3, 0.7]) k.tube([length * s, 0, 0], [length * s + 0.04, 0, 0], r * 1.05, r * 1.05, { part, fill: 0 });
    };
    link(3, LINK1, 0.17);
    link(4, LINK2, 0.13);
    k.tube([0, 0, -0.2], [0, 0, 0.2], 0.16, 0.16, { part: 5 });
    k.box([0.2, 0, 0], [0.14, 0.36, 0.2], { part: 5, accent: true });
    for (const s of [-1, 1]) k.box([0.42, s * 0.14, 0], [0.32, 0.06, 0.14], { part: 5, accent: true });
  },
  animate(t, p) {
    const a = 0.35 + 0.42 * Math.sin(t * 0.9);
    const b = 1.5 + 0.5 * Math.sin(t * 0.9 + 0.9);
    const [x, y, z] = SHOULDER;
    place(p[1], x, y, z, a);
    place(p[2], x + Math.cos(a) * UPPER, y + Math.sin(a) * UPPER, z, b);
    const [A, B] = [a + 0.75, b + 0.55];
    const [rx, ry, rz] = ROBOT;
    const ex = rx + Math.cos(A) * LINK1;
    const ey = ry + Math.sin(A) * LINK1;
    place(p[3], rx, ry, rz, A);
    place(p[4], ex, ey, rz, B);
    place(p[5], ex + Math.cos(B) * LINK2, ey + Math.sin(B) * LINK2, rz, B + 0.5);
  },
};

// Medidor: la tarjeta y la pieza guardan la proporción real (85,60 x 53,98 y 44,1 x 28,6 mm)
const MM = 1.95 / 85.6;
const arrows = (k: Kit, a: V3, b: V3, part = 0) => {
  k.line(a, b, { accent: true, width: 0.022, weight: 1.6, part });
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const l = Math.hypot(dx, dy);
  const [nx, ny] = [(-dy / l) * 0.1, (dx / l) * 0.1];
  for (const p of [a, b]) k.line([p[0] - nx, p[1] - ny, p[2]], [p[0] + nx, p[1] + ny, p[2]], { accent: true, width: 0.022, weight: 1.6, part });
};

const medidor: Model = {
  dark: true,
  draw(k) {
    k.within(transform(0, 1.85, 0, -0.1, -0.16), () => {
      k.box([0, 0, 0], [4.7, 2.75, 0.2], { fill: 0.03, edge: 1.6 });
      k.quad([-2.1, -1.24, 0.11], [2.1, -1.24, 0.11], [2.1, 1.24, 0.11], [-2.1, 1.24, 0.11], { fill: 0.03 });
      k.tube([2.22, 0, 0.1], [2.22, 0, 0.12], 0.07, 0.07, { fill: 0 });
      const [cw, ch] = [85.6 * MM, 53.98 * MM];
      k.within(transform(-0.85, -0.08, 0.34, 0, 0, 0.06), () => {
        k.box([0, 0, 0], [cw, ch, 0.05], { fill: 0.4, edge: 1.8 });
        k.drawing(cw, ch, (c, W, H) => {
          c.fillRect(W * 0.1, H * 0.3, W * 0.15, H * 0.2);
          for (let i = 0; i < 4; i++) c.fillRect(W * (0.1 + i * 0.21), H * 0.64, W * 0.16, H * 0.07);
          c.fillRect(W * 0.1, H * 0.8, W * 0.36, H * 0.05);
        }, { density: 3 });
      });
      const [pw, ph] = [44.1 * MM, 28.6 * MM];
      const [px, py, pz] = [1.15, -0.2, 0.34];
      k.box([px, py, pz], [pw, ph, 0.16], { accent: true, fill: 1.3, edge: 2 });
      arrows(k, [px - pw / 2, py + ph / 2 + 0.17, pz], [px + pw / 2, py + ph / 2 + 0.17, pz]);
      arrows(k, [px + pw / 2 + 0.17, py - ph / 2, pz], [px + pw / 2 + 0.17, py + ph / 2, pz]);
      const text = (value: string) => (c: CanvasRenderingContext2D, W: number, H: number) => {
        c.font = `700 ${H * 0.9}px Archivo, Arial, sans-serif`;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(value, W / 2, H / 2);
      };
      k.within(transform(px, py + ph / 2 + 0.38, pz), () => k.drawing(0.8, 0.26, text("44,1"), { density: 2.2 }));
      k.within(transform(px + 0.1, py - ph / 2 - 0.25, pz), () => k.drawing(0.8, 0.26, text("28,6"), { density: 2.2 }));
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
        k.line([sx * 1.95, sy * 1.1, 0.14], [sx * 1.7, sy * 1.1, 0.14], { width: 0.03, weight: 2 });
        k.line([sx * 1.95, sy * 1.1, 0.14], [sx * 1.95, sy * 0.85, 0.14], { width: 0.03, weight: 2 });
      }
      k.line([0, -1.2, 0.46], [0, 1.2, 0.46], { part: 1, accent: true, width: 0.03, weight: 2.4 });
    });
  },
  animate(t, p) {
    place(p[1], Math.sin(t * 0.8) * 1.95, 0, 0);
  },
};

// Running: un relieve con curvas de nivel y una ruta que se recorre
const land = (x: number, z: number) =>
  1.35 * Math.exp(-((x + 0.9) ** 2) / 0.9 - (z + 0.35) ** 2 / 0.7) +
  0.95 * Math.exp(-((x - 1.15) ** 2) / 0.7 - (z + 0.6) ** 2 / 0.55) +
  0.42 * Math.exp(-((x - 0.5) ** 2) / 1.3 - (z - 0.75) ** 2 / 0.5) + 0.05;
const MAP = transform(0, 0.84, 0, 0.42, -0.12);
const route = (t: number): V3 => {
  const a = t * Math.PI * 2;
  const x = 1.75 * Math.cos(a) + 0.28 * Math.cos(3 * a);
  const z = 0.95 * Math.sin(a) + 0.2 * Math.sin(2 * a + 0.6);
  return [x, land(x, z) + 0.05, z];
};

const running: Model = {
  dark: false,
  draw(k) {
    k.within(MAP, () => {
      const [W, D] = [5, 3.3];
      const sample = (ok: (h: number, slope: number, r: () => number) => boolean) => (r: () => number, out: Float32Array) => {
        for (let tries = 0; tries < 400; tries++) {
          const x = (r() - 0.5) * W;
          const z = (r() - 0.5) * D;
          const h = land(x, z);
          const gx = (land(x + 0.01, z) - h) / 0.01;
          const gz = (land(x, z + 0.01) - h) / 0.01;
          if (ok(h, Math.hypot(gx, gz), r)) {
            const l = Math.hypot(gx, 1, gz);
            out.set([x, h, z, -gx / l, 1 / l, -gz / l]);
            return;
          }
        }
        out.fill(0);
      };
      k.custom(44000, sample((h, slope) => {
        const d = Math.abs(((h / 0.13) % 1) - 0.5) * 0.13;
        return slope > 0.14 && d < 0.008 * Math.hypot(slope, 0.5);
      }));
      k.custom(9000, sample((h, slope, r) => r() < slope * 0.5));
      const edge = (at: (t: number) => [number, number], length: number) => {
        k.path((t) => { const [x, z] = at(t); return [x, land(x, z), z]; }, length, { weight: 1.4 });
        k.path((t) => { const [x, z] = at(t); return [x, -0.22, z]; }, length, { weight: 1.2 });
        k.custom(length * 130, (r, out) => { const [x, z] = at(r()); out.set([x, -0.22 + r() * (land(x, z) + 0.22), z, 0, 0, 0]); });
      };
      edge((t) => [(t - 0.5) * W, D / 2], W);
      edge((t) => [-W / 2, (t - 0.5) * D], D);
      edge((t) => [W / 2, (t - 0.5) * D], D);
      k.path((t) => { const [x, z] = [(t - 0.5) * W, -D / 2]; return [x, land(x, z), z]; }, W);

      const g = new THREE.PlaneGeometry(W - 0.03, D - 0.03, 60, 40).rotateX(-Math.PI / 2);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) pos.setY(i, land(pos.getX(i), pos.getZ(i)) - 0.03);
      k.solid(g);
      k.path(route, 7.2, { accent: true, width: 0.055, weight: 2.6, size: 1.1 });
    });
    k.ellipsoid([0, 0.62, 0], [0.2, 0.2, 0.2], { part: 1, accent: true, fill: 2 });
    k.tube([0, 0, 0], [0, 0.5, 0], 0.012, 0.15, { part: 1, accent: true, fill: 2 });
  },
  animate(t, p) {
    const at = new THREE.Vector3(...route((t * 0.06) % 1)).applyMatrix4(MAP);
    place(p[1], at.x, at.y + Math.abs(Math.sin(t * 5)) * 0.05, at.z);
  },
};

// Mesa arcade: proporciones del modelo de SketchUp, 8 tiras de LED, botones, patas y LCD
const [COLS, ROWS, CELL] = [16, 8, 0.225];
const TABLE = transform(0, 1.42, 0, 0.66, -0.26);
const cellAt = (c: number, r: number): V3 => [(c - (COLS - 1) / 2) * CELL, 0.25, (r - (ROWS - 1) / 2) * CELL];
/** Recorrido cerrado que pasa por todas las casillas, para que la serpiente nunca choque. */
const loop: [number, number][] = [];
for (let r = 0; r < ROWS; r++) for (let c = 1; c < COLS; c++) loop.push([r % 2 ? COLS - c : c, r]);
for (let r = ROWS - 1; r >= 0; r--) loop.push([0, r]);
const SNAKE = 8;

const arcade: Model = {
  dark: true,
  draw(k) {
    k.within(TABLE, () => {
      const [L, W, H] = [4.3, 2.4, 0.42];
      k.box([0, 0, 0], [L, H, W], { fill: 0.1, edge: 2 });
      const [l, w] = [(COLS * CELL) / 2 + 0.07, (ROWS * CELL) / 2 + 0.07];
      k.quad([-l, 0.22, w], [l, 0.22, w], [l, 0.22, -w], [-l, 0.22, -w], { fill: 0, edge: 2.2 });
      const s = CELL * 0.33;
      for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
        const [x, y, z] = cellAt(c, r);
        k.quad([x - s, y - 0.02, z + s], [x + s, y - 0.02, z + s], [x + s, y - 0.02, z - s], [x - s, y - 0.02, z - s], { fill: 0, edge: 0.45 });
      }
      for (const x of [-1.75, 1.75]) for (const z of [-0.85, 0.85]) k.tube([x, -H / 2 - 0.55, z], [x, -H / 2, z], 0.19, 0.19, { fill: 0.9 });
      const button = (x: number, z: number, dir: V3, accent: boolean) => {
        k.tube([x, 0, z], [x + dir[0] * 0.05, 0, z + dir[2] * 0.05], 0.17, 0.17, { fill: 0.6 });
        k.tube([x, 0, z], [x + dir[0] * 0.13, 0, z + dir[2] * 0.13], 0.12, 0.12, { accent, fill: 2.4, edge: 1.6 });
      };
      button(1.85, W / 2, [0, 0, 1], true);
      button(-1.85, W / 2, [0, 0, 1], false);
      button(L / 2, 0.8, [1, 0, 0], true);
      button(-L / 2, 0.8, [-1, 0, 0], false);
      // Las pegatinas del lateral
      k.within(transform(0, 0, W / 2 + 0.012), () => k.drawing(2.9, 0.36, (c, width, height) => {
        const u = height / 10;
        const alien = ["00100000100", "00010001000", "00111111100", "01101110110", "11111111111", "10111111101", "10100000101", "00011011000"];
        for (const x0 of [width * 0.02, width * 0.86]) alien.forEach((row, j) => [...row].forEach((v, i) => v === "1" && c.fillRect(x0 + i * u, (j + 1) * u, u + 0.5, u + 0.5)));
        c.beginPath();
        c.moveTo(width * 0.34, height / 2);
        c.arc(width * 0.34, height / 2, height * 0.4, 0.6, Math.PI * 2 - 0.6);
        c.fill();
        for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(width * (0.43 + i * 0.065), height / 2, height * 0.09, 0, 7); c.fill(); }
      }, { density: 2.4 }));
      k.within(transform(0.1, 0.42, -W / 2 - 0.02, -0.5), () => {
        k.box([0, 0, 0], [1.25, 0.42, 0.09], { fill: 0.3, edge: 1.6 });
        k.within(transform(0, 0, 0.055), () => k.drawing(1.1, 0.26, (c, width, height) => {
          c.font = `600 ${height * 0.5}px monospace`;
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText("hello, world!", width / 2, height / 2);
        }, { density: 2.6 }));
      });
      const lit = (part: number, accent: boolean) => k.box([0, 0, 0], [CELL * 0.8, 0.07, CELL * 0.8], { part, accent, fill: 3.4, edge: 2, solid: false });
      for (let i = 1; i <= SNAKE; i++) lit(i, false);
      lit(SNAKE + 1, true);
    });
  },
  animate(t, p) {
    const head = Math.floor(t * 7);
    const inTable = (m: THREE.Matrix4, [c, r]: [number, number]) => {
      const [x, y, z] = cellAt(c, r);
      m.copy(TABLE).multiply(transform(x, y, z)).multiply(new THREE.Matrix4().copy(TABLE).invert());
    };
    for (let i = 0; i < SNAKE; i++) inTable(p[i + 1], loop[(head - i + loop.length * 2) % loop.length]);
    const food = (Math.floor(head / 23) * 23 + 23) % loop.length;
    inTable(p[SNAKE + 1], loop[food]);
  },
};

// F1Gest: un monoplaza
const CAR = transform(0, 0.02, 0, 0.1, -0.52);
const wheels: V3[] = [[1.55, 0.46, 0.86], [1.55, 0.46, -0.86], [-1.55, 0.5, 0.86], [-1.55, 0.5, -0.86]];
const f1gest: Model = {
  dark: false,
  draw(k) {
    k.within(CAR, () => {
      k.loft([[-2.05, 0.58, 0, 0.3, 0.34], [-1.1, 0.66, 0, 0.56, 0.52], [-0.25, 0.66, 0, 0.62, 0.66], [0.65, 0.58, 0, 0.46, 0.58], [1.5, 0.46, 0, 0.28, 0.34], [2.35, 0.34, 0, 0.14, 0.2]], { fill: 0.9 });
      k.loft([[-1.15, 1.02, 0, 0.16, 0.1], [-0.72, 1.12, 0, 0.46, 0.24], [-0.5, 1.15, 0, 0.44, 0.3]], { fill: 1.2 });
      for (const s of [-1, 1]) {
        k.loft([[-1.2, 0.42, s * 0.44, 0.22, 0.3], [-0.5, 0.48, s * 0.56, 0.42, 0.52], [0.35, 0.48, s * 0.56, 0.4, 0.5]], { fill: 1 });
        k.box([-2.1, 1.12, s * 0.72], [0.62, 0.62, 0.04], { fill: 0.8, edge: 1.3 });
        k.box([2.3, 0.3, s * 0.98], [0.5, 0.26, 0.04], { fill: 0.8, edge: 1.3 });
        for (const x of [1.55, -1.55]) for (const dx of [-0.22, 0.22]) {
          k.line([x + dx, 0.56, s * 0.18], [x, 0.56, s * 0.7], { width: 0.03, weight: 1.6 });
          k.line([x + dx, 0.38, s * 0.18], [x, 0.38, s * 0.7], { width: 0.03, weight: 1.6 });
        }
      }
      k.box([-0.1, 0.2, 0], [3, 0.06, 1.5], { fill: 0.9 });
      k.box([-2.15, 1.32, 0], [0.42, 0.06, 1.44], { accent: true, fill: 1.6, edge: 2 });
      k.box([-2.05, 1.12, 0], [0.3, 0.05, 1.44], { fill: 1 });
      k.box([-2, 0.86, 0], [0.16, 0.5, 0.08], { fill: 1.2 });
      k.box([2.35, 0.2, 0], [0.46, 0.05, 1.96], { accent: true, fill: 1.6, edge: 2 });
      k.box([2.15, 0.3, 0], [0.24, 0.04, 1.9], { fill: 1 });
      k.ellipsoid([-0.02, 1.06, 0], [0.2, 0.2, 0.18], { accent: true, fill: 2 });
      // Halo
      k.path((t) => { const a = (t - 0.5) * Math.PI; return [-0.25 + 0.85 * Math.cos(a), 1.2 - 0.04 * Math.cos(a), 0.34 * Math.sin(a)]; }, 2, { width: 0.07, weight: 2.4 });
      k.line([0.6, 1.16, 0], [0.72, 0.82, 0], { width: 0.06, weight: 2.4 });
    });
    wheels.forEach(([, r], i) => {
      const part = i + 1;
      const w = i < 2 ? 0.17 : 0.21;
      k.tube([0, 0, -w], [0, 0, w], r, r, { part, fill: 1.5, edge: 2 });
      for (const z of [-w - 0.01, w + 0.01]) {
        k.path((t) => [Math.cos(t * 6.2832) * r * 0.62, Math.sin(t * 6.2832) * r * 0.62, z], r * 3.9, { part, accent: true, width: 0.03, weight: 1.5 });
        for (let s = 0; s < 5; s++) {
          const a = (s / 5) * Math.PI * 2;
          k.line([0, 0, z], [Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, z], { part, width: 0.05, weight: 1.6 });
        }
      }
    });
    const r = random(5);
    for (let i = 0; i < 14; i++) {
      const [x, y, z, l] = [(r() - 0.5) * 5, 0.05 + r() * 1.5, (r() > 0.5 ? 1 : -1) * (1.25 + r() * 0.5), 0.4 + r() * 0.8];
      k.within(CAR, () => k.line([x, y, z], [x + l, y, z], { part: 5 + (i % 2), width: 0.012, weight: 0.5 }));
    }
  },
  animate(t, p) {
    wheels.forEach(([x, y, z], i) => p[i + 1].copy(CAR).multiply(transform(x, y, z, 0, 0, -t * 5)));
    for (const i of [0, 1]) {
      const s = 1.6 - ((t * 1.4 + i * 1.6) % 3.2);
      p[5 + i].copy(CAR).multiply(transform(s, 0, 0)).multiply(new THREE.Matrix4().copy(CAR).invert());
    }
  },
};

// Presupuestos: una corredera de aluminio que se abre, acotada, y su presupuesto
const WINDOW = transform(-0.75, 1.95, 0, 0, 0.3);
const presupuestos: Model = {
  dark: true,
  draw(k) {
    k.within(WINDOW, () => {
      const [W, H, P] = [2.9, 2.7, 0.14];
      const frame = (x: number, w: number, h: number, z: number, d: number, part: number, fill: number, y = 0) => {
        k.box([x, y + h / 2 - P / 2, z], [w, P, d], { part, fill, edge: 1.3 });
        k.box([x, y - h / 2 + P / 2, z], [w, P, d], { part, fill, edge: 1.3 });
        for (const s of [-1, 1]) k.box([x + s * (w / 2 - P / 2), y, z], [P, h - 2 * P, d], { part, fill, edge: 1.3 });
      };
      frame(0, W, H, 0, 0.34, 0, 1.2);
      k.box([0, H / 2 + 0.2, 0], [W, 0.4, 0.42], { fill: 0.7, edge: 1.5 });
      const sash = (x: number, z: number, part: number) => {
        const [w, h] = [1.36, H - 2 * P];
        frame(x, w, h, z, 0.08, part, 0.8);
        for (const [a, b] of [[-0.35, 0.25], [-0.15, 0.45]]) k.line([x + a, -0.5, z], [x + b, 0.5, z], { part, width: 0.05, weight: 0.8 });
        k.box([x + (part ? -0.52 : 0.52), 0, z + 0.07], [0.05, 0.34, 0.05], { part, accent: true, fill: 2, edge: 2 });
      };
      sash(-0.63, -0.06, 0);
      sash(0.63, 0.08, 1);
      // Persiana
      for (let i = 0; i < 7; i++) k.box([0, 1.16 - i * 0.1, -0.13], [W - 2 * P, 0.08, 0.03], { part: 2, fill: 1.1, edge: 0.9, solid: false });
      arrows(k, [-W / 2, -H / 2 - 0.2, 0.2], [W / 2, -H / 2 - 0.2, 0.2]);
      arrows(k, [-W / 2 - 0.25, -H / 2, 0.2], [-W / 2 - 0.25, H / 2, 0.2]);
    });
    k.within(transform(1.85, 1.3, 0.55, -0.08, -0.3, -0.04), () => {
      const [w, h] = [1.5, 2.05];
      k.box([0, 0, 0], [w, h, 0.03], { fill: 0.03, edge: 1.6 });
      k.within(transform(0, 0, 0.025), () => {
        k.drawing(w, h, (c, W, H) => {
          c.fillRect(W * 0.1, H * 0.07, W * 0.34, H * 0.06);
          c.fillRect(W * 0.66, H * 0.08, W * 0.24, H * 0.02);
          c.fillRect(W * 0.66, H * 0.11, W * 0.16, H * 0.02);
          for (let i = 0; i < 6; i++) {
            const y = H * (0.25 + i * 0.085);
            c.fillRect(W * 0.1, y, W * (0.3 + ((i * 7) % 4) * 0.05), H * 0.025);
            c.fillRect(W * 0.76, y, W * 0.14, H * 0.025);
            c.fillRect(W * 0.1, y + H * 0.05, W * 0.8, H * 0.004);
          }
        }, { density: 1.5 });
        k.drawing(w, h, (c, W, H) => c.fillRect(W * 0.56, H * 0.82, W * 0.34, H * 0.08), { accent: true, density: 1.5 });
      });
    });
  },
  animate(t, p) {
    const s = 0.5 - 0.5 * Math.cos(t * 0.7);
    const inverse = new THREE.Matrix4().copy(WINDOW).invert();
    p[1].copy(WINDOW).multiply(transform(-1.05 * s, 0, 0)).multiply(inverse);
    p[2].copy(WINDOW).multiply(transform(0, 0.45 * s, 0)).multiply(inverse);
  },
};

// Prensa: periódicos que entran en el flujo y salen resumidos en el móvil
const wires: [V3, V3][] = [
  [[-1.05, 2.72, 0.2], [0.02, 1.95, 0]],
  [[-0.95, 1.75, 0.3], [0.02, 1.75, 0]],
  [[-1.05, 0.78, 0.4], [0.02, 1.55, 0]],
  [[0.68, 1.75, 0], [1.3, 1.75, 0]],
];
const wire = (i: number, t: number): V3 => {
  const [a, b] = wires[i];
  const s = t * t * (3 - 2 * t);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * t];
};
const noticias: Model = {
  dark: false,
  draw(k) {
    const paper = (x: number, y: number, z: number, rz: number, variant: number) => k.within(transform(x, y, z, 0, 0.32, rz), () => {
      const [w, h] = [1.3, 0.98];
      k.box([0, 0, 0], [w, h, 0.06], { fill: 0.1, edge: 1.5 });
      k.within(transform(0, 0, 0.04), () => k.drawing(w, h, (c, W, H) => {
        c.fillRect(W * 0.07, H * 0.08, W * 0.86, H * 0.14);
        c.fillRect(W * 0.07, H * 0.27, W * 0.86, H * 0.015);
        const left = variant % 2 === 0;
        c.fillRect(W * (left ? 0.07 : 0.52), H * 0.35, W * 0.41, H * 0.36);
        for (let i = 0; i < 8; i++) c.fillRect(W * (left ? 0.54 : 0.07), H * (0.35 + i * 0.07), W * (i % 3 === 2 ? 0.27 : 0.39), H * 0.03);
        for (let i = 0; i < 2; i++) c.fillRect(W * (left ? 0.07 : 0.52), H * (0.77 + i * 0.07), W * 0.41, H * 0.03);
      }, { density: 1.3 }));
    });
    paper(-1.75, 2.72, 0, 0.08, 0);
    paper(-1.65, 1.7, 0.15, -0.04, 1);
    paper(-1.75, 0.68, 0.3, 0.05, 2);
    wires.forEach((_, i) => {
      k.path((t) => wire(i, t), 1.3, { width: 0.02, weight: 1.4 });
      k.ellipsoid([0, 0, 0], [0.085, 0.085, 0.085], { part: i + 1, accent: true, fill: 3 });
    });
    k.within(transform(0.35, 1.75, 0, 0, 0.1), () => {
      k.box([0, 0, 0], [0.68, 0.68, 0.3], { fill: 0.7, edge: 1.8 });
      k.within(transform(0, 0, 0.165), () => k.drawing(0.5, 0.5, (c, W, H) => {
        c.beginPath();
        c.moveTo(W / 2, 0);
        for (const [x, y] of [[W, H / 2], [W / 2, H], [0, H / 2], [W / 2, 0]]) c.quadraticCurveTo(W / 2, H / 2, x, y);
        c.fill();
      }, { accent: true, density: 2.4 }));
    });
    k.within(transform(2, 1.78, 0.1, 0, -0.26), () => {
      const [w, h] = [1.5, 3.05];
      k.box([0, 0, 0], [w, h, 0.16], { fill: 0.12, edge: 1.8 });
      k.within(transform(0, 0, 0.09), () => {
        k.drawing(w, h, (c, W, H) => {
          c.lineWidth = W * 0.018;
          c.strokeRect(W * 0.05, H * 0.025, W * 0.9, H * 0.95);
          c.fillRect(W * 0.38, H * 0.045, W * 0.24, H * 0.014);
          const bubble = (y: number, lines: number, icon: boolean) => {
            c.strokeRect(W * 0.13, H * y, W * 0.66, H * (0.05 + lines * 0.034));
            for (let i = 0; i < lines; i++) c.fillRect(W * 0.19, H * (y + 0.027 + i * 0.034), W * (i === lines - 1 ? 0.3 : 0.53), H * 0.012);
            if (icon) c.fillRect(W * 0.13, H * (y - 0.035), W * 0.3, H * 0.018);
          };
          bubble(0.16, 4, true);
          bubble(0.42, 3, true);
          bubble(0.65, 5, true);
        }, { density: 1.7 });
      });
    });
    plane(k, 5);
  },
  animate(t, p) {
    for (let i = 0; i < 4; i++) place(p[i + 1], ...wire(i, (t * 0.45 + (i === 3 ? 0.1 : i * 0.3)) % 1));
    p[5].copy(transform(0.55 + Math.sin(t * 0.9) * 0.12, 3.05 + Math.sin(t * 1.5) * 0.1, 0.3, 0.3, 0.3, 0.25 + Math.sin(t * 1.1) * 0.08));
  },
};

function plane(k: Kit, part: number) {
  const o = { part, accent: true, fill: 1.4, edge: 2.2 };
  const nose: V3 = [0.5, 0.1, 0];
  const tail: V3 = [-0.38, 0, 0];
  for (const s of [1, -1]) {
    const wing: V3 = [-0.45, 0.16, s * 0.42];
    k.quad(nose, wing, tail, tail, o);
    k.quad(nose, tail, tail, wing, o);
  }
  k.quad(nose, tail, [-0.3, -0.2, 0], [-0.3, -0.2, 0], o);
  k.quad(nose, [-0.3, -0.2, 0], [-0.3, -0.2, 0], tail, o);
}

const contact: Model = {
  dark: true,
  draw: (k) => plane(k, 1),
  animate(t, p) {
    const a = t * 0.7;
    p[1].copy(transform(-2.05 + Math.cos(a) * 0.3, 2.75 + Math.sin(a * 1.7) * 0.22, 0.7, 0.5, 0.4, 0.3 + Math.sin(a) * 0.25));
  },
};

export const models: Record<StopId, Model> = {
  intro: { dark: true, draw: () => {} },
  kinema, medidor, running, arcade, f1gest, presupuestos, noticias, contact,
};

/** El retrato llega como int16 [x, y, z, brillo]; scripts/portrait.py explica el formato. */
function withPortrait(cloud: Cloud, portrait: Int16Array, total: number) {
  const size = 3.9;
  for (let i = 0; i < total; i++) {
    if (cloud.style[i]) continue;
    const [x, y, z, tone] = portrait.subarray(i * 4, i * 4 + 4);
    cloud.position.set([(x / 32767) * size, (y / 32767) * size, (z / 32767) * size - 0.2, 0], i * 4);
    cloud.normal.fill(0, i * 4, i * 4 + 4);
    cloud.style[i] = 0.72 + (tone / 32767) * 0.45;
  }
  return cloud;
}

export function buildCloud(id: StopId, total: number, portrait: Int16Array | null): Cloud {
  const model = models[id];
  const kit = new Kit(model.dark);
  model.draw(kit);
  const cloud = kit.build(total);
  const hasPortrait = id === "intro" || id === "contact";
  return hasPortrait && portrait ? withPortrait(cloud, portrait, total) : cloud;
}

/** Lo que se ve mientras carga: un nudo dentro de una esfera. */
export function loaderCloud(total: number): Cloud {
  const kit = new Kit(true);
  kit.custom(total * 0.7, (r, out) => {
    const t = r() * Math.PI * 2;
    const R = 0.85 + 0.3 * Math.cos(3.5 * 2 * t);
    const j = () => (r() + r() + r() - 1.5) * 0.09;
    out.set([R * Math.cos(2 * t) + j(), 1.9 + R * Math.sin(2 * t) + j(), 0.35 * Math.sin(7 * t) + j(), 0, 0, 0]);
  });
  kit.custom(total * 0.3, (r, out) => {
    const u = r() * 2 - 1;
    const t = r() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u) * 1.5;
    out.set([s * Math.cos(t), 1.9 + u * 1.5, s * Math.sin(t), 0, 0, 0]);
  }, { size: 0.7 });
  return kit.build(total);
}
