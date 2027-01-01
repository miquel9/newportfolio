import * as THREE from "three";
import { Font, type FontData } from "three/addons/loaders/FontLoader.js";
import { stopIds, type StopId } from "@/content/site";
import { PARTS, transform, type Cloud } from "./kit";
import { buildCloud, loaderCloud, models } from "./models";

const FOV = 26;
const DISC = 5;
const LETTER_RADIUS = 4.35;
const MORPH = 1.5;
const WIPE = 0.85;

// Cada píxel decide si es papel o tinta: así el cambio de color cruza a la vez fondo, letras y puntos
const TONE = /* glsl */ `
uniform vec2 uRes; uniform float uDpr; uniform float uFrom; uniform float uTo; uniform float uWipe;
const vec3 PAPER = vec3(.953, .953, .941);
const vec3 INK = vec3(.047, .047, .051);
const vec3 ACCENT = vec3(1., .451, .059);
float tone() {
  float cell = 15. * uDpr;
  vec2 g = gl_FragCoord.xy / cell;
  float x = (floor(g.x) + .5) * cell / uRes.x;
  float v = clamp((uWipe * 1.45 - x) / .45, 0., 1.);
  return mix(uFrom, uTo, step(length(fract(g) - .5), v * .76));
}
vec3 bg(float t) { return mix(PAPER, INK, t); }
vec3 fg(float t) { return mix(INK, PAPER, t); }
`;

const ease = (t: number) => 1 - (1 - t) ** 3;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export type StageOptions = {
  labels: Record<StopId, string>;
  fontData: FontData;
  reduced: boolean;
  onReady: () => void;
  /** El navegador ha retirado WebGL, por ejemplo por falta de memoria */
  onLost: () => void;
};
export type Stage = ReturnType<typeof createStage>;

export function createStage(canvas: HTMLCanvasElement, { labels, fontData, reduced, onReady, onLost }: StageOptions) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.debug.onShaderError = () => onLost();
  canvas.addEventListener("webglcontextlost", () => { if (!disposed) onLost(); });
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  const total = small ? 60_000 : 110_000;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
  const font = new Font(fontData);
  // El rabillo de la Q de Archivo baja de la línea y se hundiría en el disco.
  // Esta es su O con el rabillo cruzando la esquina y apoyado en la línea, como las demás letras.
  font.data.glyphs.Q = {
    ...font.data.glyphs.Q,
    ha: 690,
    o: "m 328 -12 q 169 26 234 -12 q 71 142 104 64 q 37 344 37 221 q 71 545 37 466 q 169 661 104 624 q 328 699 234 699 q 487 661 422 699 q 585 545 552 624 q 618 344 618 466 q 572 114 618 200 l 682 0 l 500 0 l 473 18 q 328 -12 412 -12 m 328 123 q 380 133 358 123 l 318 201 l 405 277 l 446 234 q 451 301 451 264 l 451 387 q 444 462 451 429 q 422 518 437 495 q 384 553 407 541 q 328 565 360 565 q 272 553 295 565 q 233 518 248 541 q 212 462 219 495 q 205 387 205 429 l 205 301 q 212 225 205 258 q 233 169 219 192 q 272 135 248 147 q 328 123 295 123",
  };

  const shared = {
    uRes: { value: new THREE.Vector2(1, 1) },
    uDpr: { value: 1 },
    uFrom: { value: 1 },
    uTo: { value: 1 },
    uWipe: { value: 1 },
    uTime: { value: 0 },
  };
  const material = (o: THREE.ShaderMaterialParameters) =>
    new THREE.ShaderMaterial({ ...o, uniforms: { ...shared, ...o.uniforms }, fragmentShader: TONE + o.fragmentShader });

  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    material({
      depthTest: false, depthWrite: false,
      vertexShader: `void main() { gl_Position = vec4(position.xy, 1., 1.); }`,
      fragmentShader: `void main() {
        float t = tone();
        vec2 p = mod(gl_FragCoord.xy, 26. * uDpr) - 13. * uDpr;
        gl_FragColor = vec4(mix(bg(t), fg(t), .1 * step(length(p), .8 * uDpr)), 1.);
      }`,
    }),
  );
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -10;

  // La sala: rejilla dibujada en las caras interiores de una caja
  const room = new THREE.Mesh(
    new THREE.BoxGeometry(17, 10, 36),
    material({
      side: THREE.BackSide, transparent: true, depthWrite: false,
      vertexShader: `varying vec3 vP; varying vec3 vN; varying float vZ;
        void main() { vP = position; vN = abs(normal); vec4 w = modelMatrix * vec4(position, 1.); vZ = w.z; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `varying vec3 vP; varying vec3 vN; varying float vZ;
        float grid(float v, float cells) { float d = abs(fract(v * cells - .5) - .5) / fwidth(v * cells); return 1. - smoothstep(uDpr * .4, uDpr * 1.1, d); }
        void main() {
          vec3 q = vP / vec3(17., 10., 36.) + .5;
          float a = 0.;
          if (vN.x < .5) a = max(a, grid(q.x, 5.));
          if (vN.y < .5) a = max(a, grid(q.y, 4.));
          if (vN.z < .5) a = max(a, grid(q.z, 12.));
          float t = tone();
          gl_FragColor = vec4(fg(t), a * .17 * (1. - smoothstep(-9., 6., vZ)));
        }`,
    }),
  );
  room.position.set(0, 2.2, -2);

  const turntable = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(DISC, DISC, 0.46, 160).translate(0, -0.23, 0),
    material({
      vertexShader: `varying vec3 vP; varying vec3 vN;
        void main() { vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `varying vec3 vP; varying vec3 vN;
        float ring(float r, float at) { return 1. - smoothstep(.6, 1.4, abs(r - at) / fwidth(r) / uDpr); }
        void main() {
          float t = tone(); vec3 c;
          if (vN.y > .5) {
            float r = length(vP.xz);
            float dash = step(.5, fract(atan(vP.z, vP.x) * 40.));
            float line = max(ring(r, ${DISC - 0.03}) * .6, max(ring(r, 3.3) * .25, ring(r, 2.3) * dash * .22));
            c = mix(bg(t), fg(t), .05 + line);
          } else {
            float lit = .5 - .5 * vP.x / ${DISC}.;
            c = mix(bg(t), fg(t), mix(mix(.34, .14, lit), .06 + .2 * lit, t));
          }
          gl_FragColor = vec4(c, 1.);
        }`,
    }),
  );
  scene.add(backdrop, room, turntable);
  turntable.add(disc);

  // Puntos
  const identity = () => Array.from({ length: PARTS }, () => new THREE.Matrix4());
  const uniforms = {
    uP: { value: 1 }, uSize: { value: 1 },
    uPartsA: { value: identity() }, uPartsB: { value: identity() },
    uMouse: { value: new THREE.Vector2(9, 9) }, uAspect: { value: 1 },
  };
  const geometry = new THREE.BufferGeometry();
  const attribute = (name: string, array: THREE.TypedArray, size: number, normalized = false) =>
    geometry.setAttribute(name, new THREE.BufferAttribute(array, size, normalized).setUsage(THREE.DynamicDrawUsage));
  geometry.setDrawRange(0, total);
  attribute("aTo", new Float32Array(total * 4), 4);
  attribute("aFrom", new Float32Array(total * 4), 4);
  attribute("aNormalTo", new Int8Array(total * 4), 4, true);
  attribute("aNormalFrom", new Int8Array(total * 4), 4, true);
  attribute("aStyleTo", new Float32Array(total), 1);
  attribute("aStyleFrom", new Float32Array(total), 1);
  attribute("aSeed", new Float32Array(total * 4).map(() => Math.random()), 4);

  const points = new THREE.Points(geometry, material({
    uniforms,
    vertexShader: `
      attribute vec4 aFrom; attribute vec4 aTo; attribute vec4 aNormalTo; attribute vec4 aNormalFrom;
      attribute float aStyleTo; attribute float aStyleFrom; attribute vec4 aSeed;
      uniform float uP, uSize, uDpr, uTime, uAspect; uniform vec2 uMouse; uniform mat4 uPartsA[${PARTS}]; uniform mat4 uPartsB[${PARTS}];
      varying float vAccent;
      void main() {
        mat4 A = uPartsA[int(aFrom.w + .5)]; mat4 B = uPartsB[int(aTo.w + .5)];
        float p = clamp(uP * 1.28 - aSeed.w * .28, 0., 1.);
        float a = smoothstep(0., .42, p); float b = smoothstep(.38, 1., p);
        b = 1. - pow(1. - b, 2.);
        float u = aSeed.x * 2. - 1.; float th = aSeed.y * 6.2832; float s = sqrt(1. - u * u);
        vec3 burst = vec3(0., 1.85, 0.) + vec3(s * cos(th), u, s * sin(th)) * (.12 + .75 * aSeed.z * aSeed.z);
        vec3 pos = mix(mix((A * vec4(aFrom.xyz, 1.)).xyz, burst, a), (B * vec4(aTo.xyz, 1.)).xyz, b);
        float fly = 4. * p * (1. - p);
        float sw = fly * 1.1; pos.xz = mat2(cos(sw), sin(sw), -sin(sw), cos(sw)) * pos.xz;
        pos += (aSeed.xyz - .5) * .008 * sin(uTime * 2. + aSeed.w * 40.);

        float styleT = p < .5 ? aStyleFrom : aStyleTo;
        float size = max(abs(styleT), fly * .8);
        vAccent = styleT < 0. ? 1. : 0.;

        vec4 mv = modelViewMatrix * vec4(pos, 1.);
        vec3 n = p < .5 ? mat3(A) * aNormalFrom.xyz : mat3(B) * aNormalTo.xyz;
        if (fly < .15 && dot(n, n) > .2 && dot(normalize(normalMatrix * n), normalize(-mv.xyz)) < .02) size = 0.;
        gl_Position = projectionMatrix * mv;
        vec2 d = (gl_Position.xy / gl_Position.w - uMouse) * vec2(uAspect, 1.);
        float push = exp(-dot(d, d) * 90.) * .035;
        gl_Position.xy += normalize(d + 1e-4) / vec2(uAspect, 1.) * push * (.4 + aSeed.z) * gl_Position.w;
        gl_PointSize = size * uSize;
        if (size < .05) gl_Position = vec4(2., 2., 2., 1.);
      }`,
    fragmentShader: `varying float vAccent;
      void main() {
        if (length(gl_PointCoord - .5) > .55) discard;
        gl_FragColor = vec4(vAccent > .5 ? ACCENT : fg(tone()), 1.);
      }`,
  }));
  points.frustumCulled = false;
  turntable.add(points);

  // Volúmenes del color del fondo: tapan los puntos que quedan detrás del objeto
  const solidMaterial = material({
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, side: THREE.DoubleSide,
    vertexShader: `void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `void main() { gl_FragColor = vec4(bg(tone()), 1.); }`,
  });
  let solids: { mesh: THREE.Mesh; matrix: THREE.Matrix4; part: number }[] = [];
  const solidGroup = new THREE.Group();
  turntable.add(solidGroup);

  // Letras
  const letterMaterial = (rise: { value: number }) => material({
    uniforms: { uRise: rise },
    vertexShader: `attribute float aDelay; attribute float aFront; uniform float uRise; varying float vY; varying float vFront; varying vec3 vN;
      void main() {
        float p = clamp(uRise * 1.7 - aDelay * .7, 0., 1.); p = 1. - pow(1. - p, 3.);
        vec3 q = position; q.y -= (1. - p) * 1.25; vY = q.y; vFront = aFront;
        vN = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.);
      }`,
    fragmentShader: `varying float vY; varying float vFront; varying vec3 vN;
      void main() {
        if (vY < .002) discard;
        float t = tone();
        float lit = dot(normalize(vN), normalize(vec3(-.5, .8, .35))) * .5 + .5;
        float side = mix(.66 - .42 * lit, .2 + .48 * lit, t);
        gl_FragColor = vec4(mix(bg(t), fg(t), vFront > .5 ? 1. : side), 1.);
      }`,
  });
  type Letters = { mesh: THREE.Mesh; rise: { value: number }; target: number };
  let letters: Letters[] = [];

  function buildLetters(text: string): Letters {
    let size = 0.92;
    const glyph = (c: string) => (font.data.glyphs[c]?.ha ?? 400) / font.data.resolution;
    const gap = 0.035;
    const measure = () => [...text].reduce((sum, c) => sum + (glyph(c) + gap) * size, 0);
    size *= Math.min(1, 5.3 / measure());
    let arc = -measure() / 2;
    const positions: number[] = [];
    const normals: number[] = [];
    const delays: number[] = [];
    const fronts: number[] = [];
    [...text].forEach((c, i) => {
      const width = (glyph(c) + gap) * size;
      const shapes = font.generateShapes(c, size);
      if (shapes.length) {
        const g = new THREE.ExtrudeGeometry(shapes, { depth: 0.42, bevelEnabled: false, curveSegments: 6 });
        g.translate(-width / 2, 0, -0.42);
        const flat = g.attributes.normal.array.slice();
        const angle = (arc + width / 2) / LETTER_RADIUS;
        g.applyMatrix4(transform(Math.sin(angle) * LETTER_RADIUS, 0, Math.cos(angle) * LETTER_RADIUS, 0, angle));
        for (const v of g.attributes.position.array) positions.push(v);
        for (const v of g.attributes.normal.array) normals.push(v);
        for (let v = 0; v < g.attributes.position.count; v++) {
          delays.push(text.length > 1 ? i / (text.length - 1) : 0);
          fronts.push(flat[v * 3 + 2] > 0.9 ? 1 : 0);
        }
        g.dispose();
      }
      arc += width;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute("aDelay", new THREE.Float32BufferAttribute(delays, 1));
    g.setAttribute("aFront", new THREE.Float32BufferAttribute(fronts, 1));
    const rise = { value: 0 };
    return { mesh: new THREE.Mesh(g, letterMaterial(rise)), rise, target: 1 };
  }

  let portrait: Int16Array | null = null;
  const clouds = new Map<StopId, Cloud>();
  const cloudOf = (id: StopId) => {
    let cloud = clouds.get(id);
    if (!cloud) clouds.set(id, (cloud = buildCloud(id, total, portrait)));
    return cloud;
  };

  function load(cloud: Cloud) {
    const copy = (to: string, from: string) => (geometry.attributes[to].array as Float32Array).set(geometry.attributes[from].array);
    copy("aFrom", "aTo");
    copy("aNormalFrom", "aNormalTo");
    copy("aStyleFrom", "aStyleTo");
    (geometry.attributes.aTo.array as Float32Array).set(cloud.position);
    (geometry.attributes.aNormalTo.array as Int8Array).set(cloud.normal);
    (geometry.attributes.aStyleTo.array as Float32Array).set(cloud.style);
    for (const a of Object.values(geometry.attributes)) (a as THREE.BufferAttribute).needsUpdate = true;
    for (const { mesh } of solids) solidGroup.remove(mesh);
    solids = cloud.solids.map(({ geometry: g, matrix, part }) => {
      const mesh = new THREE.Mesh(g, solidMaterial);
      mesh.matrixAutoUpdate = false;
      solidGroup.add(mesh);
      return { mesh, matrix, part };
    });
  }

  let current: StopId | null = null;
  let previous: StopId | null = null;
  let morph = 1;
  let wipe = 1;
  let prepared = 0;
  let disposed = false;

  function go(index: number) {
    const id = stopIds[index];
    if (!portrait || id === current) return;
    previous = current;
    current = id;
    load(cloudOf(id));
    morph = reduced ? 1 : 0;
    shared.uFrom.value = shared.uTo.value;
    shared.uTo.value = models[id].dark ? 1 : 0;
    wipe = reduced || shared.uFrom.value === shared.uTo.value ? 1 : 0;
    for (const l of letters) l.target = 0;
    const next = buildLetters(labels[id].toLocaleUpperCase());
    letters.push(next);
    turntable.add(next.mesh);
    spin.velocity = 0;
    spin.target = Math.round(spin.target / (Math.PI * 2)) * Math.PI * 2;
  }

  // Giro con el arrastre, y vuelta al frente al soltar
  const spin = { angle: reduced ? 0 : -0.5, target: 0, velocity: 0, dragging: false };
  const pointer = new THREE.Vector2(9, 9);
  let shift = 0;
  let shiftTarget = 0;

  function resize() {
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    shared.uRes.value.set(w * dpr, h * dpr);
    shared.uDpr.value = dpr;
    camera.aspect = w / h;
    uniforms.uAspect.value = camera.aspect;
  }

  const narrow = () => camera.aspect < 1.2;

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = reduced ? 1.2 : now / 1000;
    shared.uTime.value = t;

    morph = clamp01(morph + dt / MORPH);
    wipe = clamp01(wipe + dt / WIPE);
    uniforms.uP.value = morph;
    shared.uWipe.value = wipe;
    if (previous) models[previous].animate?.(t, uniforms.uPartsA.value);
    if (current) models[current].animate?.(t, uniforms.uPartsB.value);

    const grow = ease(clamp01((morph - 0.8) / 0.2));
    solidGroup.visible = grow > 0.02;
    for (const { mesh, matrix, part } of solids) {
      mesh.matrix.copy(uniforms.uPartsB.value[part]).multiply(matrix);
      if (grow < 1) mesh.matrix.scale(new THREE.Vector3(grow, grow, grow));
    }

    for (const l of letters) {
      const step = reduced ? 1 : dt / (l.target ? 1 : 0.45);
      if (l.target === 0 || morph > 0.3) l.rise.value = clamp01(l.rise.value + (l.target ? step : -step));
    }
    letters = letters.filter((l) => {
      if (l.target || l.rise.value > 0) return true;
      turntable.remove(l.mesh);
      l.mesh.geometry.dispose();
      (l.mesh.material as THREE.Material).dispose();
      return false;
    });

    if (!spin.dragging) {
      spin.velocity *= Math.exp(-dt * 3);
      spin.target += spin.velocity * dt;
      const front = Math.round(spin.target / (Math.PI * 2)) * Math.PI * 2;
      spin.target += (front - spin.target) * (1 - Math.exp(-dt * 1.4));
    }
    spin.angle += (spin.target - spin.angle) * (1 - Math.exp(-dt * 9));
    const look = reduced || pointer.x > 2 ? 0 : pointer.x;
    sway += (look * 0.14 + (reduced ? 0 : Math.sin(t * 0.5) * 0.035) - sway) * (1 - Math.exp(-dt * 4));
    turntable.rotation.y = spin.angle + sway;
    uniforms.uMouse.value.copy(pointer);

    // Cámara: en vertical se aleja y sube la escena para dejar sitio al texto
    shift += (shiftTarget - shift) * (reduced ? 1 : 1 - Math.exp(-dt * 5));
    const k = narrow();
    const distance = k ? Math.max(25, 2.85 / (Math.tan((FOV * Math.PI) / 360) * camera.aspect)) : (17.2 + Math.max(0, 1.5 - camera.aspect) * 5) * (1 + 0.7 * shift);
    const pitch = 0.18;
    camera.position.set(0, 1.2 + Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    camera.lookAt(0, 1.2, 0);
    const [w, h] = [canvas.clientWidth, canvas.clientHeight];
    camera.setViewOffset(w, h, k ? 0 : w * 0.31 * shift, k ? h * 0.205 : 0, w, h);
    const fit = k ? clamp01((distance - LETTER_RADIUS) / distance + 0.02) : 1;
    for (const l of letters) l.mesh.scale.set(fit, fit, 1);
    uniforms.uSize.value = (k ? 1.45 : Math.max(1.45, h / 560)) * shared.uDpr.value;

    renderer.render(scene, camera);

    // Hay navegadores que aceptan WebGL y no pintan nada. El fondo nunca es negro puro, así que se nota
    if (++frames === 20) {
      const gl = renderer.getContext();
      const pixel = new Uint8Array(4);
      gl.readPixels(4, 4, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      if (pixel[0] + pixel[1] + pixel[2] === 0) onLost();
    }

    // Las nubes siguientes se preparan de una en una, cuando no hay transición en marcha
    if (portrait && morph === 1 && prepared < stopIds.length) cloudOf(stopIds[prepared++]);
  }

  let last = performance.now();
  let sway = 0;
  let frames = 0;
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  const start = loaderCloud(total);
  load(start);
  load(start);
  renderer.setAnimationLoop(frame);

  fetch("/models/portrait.bin")
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
    .then((buffer) => new Int16Array(buffer))
    .catch(() => new Int16Array(total * 4))
    .then((data) => {
      if (disposed) return;
      portrait = data;
      onReady();
    });

  return {
    go,
    point(x: number, y: number) {
      pointer.set((x / canvas.clientWidth) * 2 - 1, 1 - (y / canvas.clientHeight) * 2);
    },
    leave() {
      pointer.set(9, 9);
    },
    grab() {
      spin.dragging = true;
      spin.velocity = 0;
    },
    drag(dx: number, dt: number) {
      const angle = (dx / canvas.clientWidth) * (narrow() ? 5 : 3.4);
      spin.target += angle;
      spin.velocity = dt > 0 ? THREE.MathUtils.clamp((angle / dt) * 1000, -6, 6) : 0;
    },
    release() {
      spin.dragging = false;
    },
    /** ¿Está el puntero sobre el objeto o su nombre? */
    hit(x: number, y: number) {
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2((x / canvas.clientWidth) * 2 - 1, 1 - (y / canvas.clientHeight) * 2), camera);
      const target = new THREE.Vector3();
      const object = new THREE.Box3(new THREE.Vector3(-2.5, 0, -0.6), new THREE.Vector3(2.5, 3.5, 0.6));
      const name = new THREE.Box3(new THREE.Vector3(-2.7, 0, 3.4), new THREE.Vector3(2.7, 0.8, 4.4));
      return Boolean(ray.ray.intersectBox(object, target) ?? ray.ray.intersectBox(name, target));
    },
    shift(on: boolean) {
      shiftTarget = on ? 1 : 0;
    },
    dispose() {
      disposed = true;
      observer.disconnect();
      renderer.setAnimationLoop(null);
      for (const cloud of clouds.values()) for (const s of cloud.solids) s.geometry.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      renderer.dispose();
    },
  };
}
