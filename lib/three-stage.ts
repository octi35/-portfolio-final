import * as THREE from "three";

/**
 * Base común de las escenas 3D: renderer, cámara, reflejos de estudio, seguimiento del
 * mouse y un loop que se pausa solo cuando la escena no está en pantalla.
 */
export interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  /** Posición del puntero normalizada (-1..1), suavizada. */
  pointer: THREE.Vector2;
  /** true en celulares / pantallas táctiles: menos geometría y partículas. */
  lowPower: boolean;
  reducedMotion: boolean;
  start: (frame: (t: number, dt: number) => void) => void;
  dispose: () => void;
}

export function createStage(mount: HTMLElement, cameraZ: number): Stage {
  const width = mount.clientWidth || 1;
  const height = mount.clientHeight || 1;
  const lowPower =
    window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.z = cameraZ;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  mount.appendChild(renderer.domElement);

  // Reflejos de estudio: es lo que hace que el metal se vea "de verdad" y no plástico.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const studio = createStudio();
  const envTexture = pmrem.fromScene(studio, 0.02).texture;
  studio.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    mesh.geometry?.dispose();
    (mesh.material as THREE.Material | undefined)?.dispose();
  });
  scene.environment = envTexture;
  pmrem.dispose();

  // Puntero: el objetivo cambia con el mouse, el valor usado se acerca suavemente.
  const pointer = new THREE.Vector2();
  const pointerTarget = new THREE.Vector2();
  const onPointerMove = (e: PointerEvent) => {
    pointerTarget.set(
      (e.clientX / window.innerWidth) * 2 - 1,
      -((e.clientY / window.innerHeight) * 2 - 1)
    );
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  const onResize = () => {
    const w = mount.clientWidth || 1;
    const h = mount.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(mount);

  // Solo se dibuja cuando la escena está visible: ahorra GPU y batería al hacer scroll.
  let visible = true;
  const intersection = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { rootMargin: "100px" }
  );
  intersection.observe(mount);

  const clock = new THREE.Clock();
  let raf = 0;
  // Con "reducir movimiento" se muestra un cuadro fijo ya terminado (sin intro ni giro).
  let elapsed = reducedMotion ? 4 : 0;

  const start = (frame: (t: number, dt: number) => void) => {
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(clock.getDelta(), 1 / 20);
      if (!visible) return;
      elapsed += reducedMotion ? 0 : dt;
      pointer.lerp(pointerTarget, 1 - Math.pow(0.0015, dt));
      frame(elapsed, reducedMotion ? 0 : dt);
      renderer.render(scene, camera);
    };
    loop();
  };

  const dispose = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onPointerMove);
    resizeObserver.disconnect();
    intersection.disconnect();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      mesh.geometry?.dispose();
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(material)) material.forEach((m) => m.dispose());
      else material?.dispose();
    });
    envTexture.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
  };

  return { scene, camera, renderer, pointer, lowPower, reducedMotion, start, dispose };
}

/**
 * Estudio fotográfico oscuro con "softboxes": el cromo refleja negro profundo con
 * franjas de luz nítidas, que es lo que lo hace ver premium (un entorno gris lo aplana).
 */
function createStudio(): THREE.Scene {
  const studio = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: 0x050506, side: THREE.BackSide })
  );
  studio.add(room);

  const softbox = (w: number, h: number, intensity: number, pos: [number, number, number], tint = 0xffffff) => {
    const color = new THREE.Color(tint).multiplyScalar(intensity);
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    panel.position.set(...pos);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };

  softbox(10, 3, 3.2, [0, 9, 2]); // luz cenital alargada
  softbox(3, 8, 2.4, [-9, 1, 3]); // tira lateral izquierda
  softbox(2, 7, 1.6, [9, -1, -2], 0xdbe4ff); // tira lateral derecha, apenas fría
  softbox(6, 2, 0.8, [0, -8, 6]); // rebote suave desde abajo
  softbox(5, 0.35, 2.4, [-1.5, 3.2, 10]); // franja frontal fina (reflejo nítido arriba)
  softbox(1.2, 1.2, 0.6, [3, -1.5, 10]); // punto de relleno frontal, tenue
  return studio;
}

/** Punto redondo y difuso para partículas (en lugar de cuadraditos). */
export function softDotTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.45)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export interface Particles {
  points: THREE.Points;
  /** Avanza el titileo. */
  update: (t: number) => void;
  /** Libera la textura (geometría y material los libera el stage). */
  dispose: () => void;
}

interface ParticleOptions {
  /** Tamaño base en píxeles a una unidad de distancia. */
  size: number;
  pixelRatio: number;
  opacity?: number;
  /** 0 = brillo fijo, 1 = titileo completo. */
  twinkle?: number;
}

/**
 * Partículas con titileo propio, calculado en la GPU: cada punto tiene su velocidad,
 * fase y tamaño, así la nube se siente viva y con profundidad.
 */
export function createParticles(positions: Float32Array, opts: ParticleOptions): Particles {
  const count = positions.length / 3;
  const seeds = new Float32Array(count * 2);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 2));

  const map = softDotTexture();
  const uniforms = {
    uMap: { value: map },
    uTime: { value: 0 },
    uSize: { value: opts.size },
    uPixelRatio: { value: opts.pixelRatio },
    uOpacity: { value: opts.opacity ?? 0.8 },
    uTwinkle: { value: opts.twinkle ?? 0.7 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      attribute vec2 aSeed;
      uniform float uTime;
      uniform float uSize;
      uniform float uPixelRatio;
      uniform float uTwinkle;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.5 + 0.5 * sin(uTime * (0.5 + aSeed.x * 1.6) + aSeed.y * 6.2831);
        vAlpha = mix(1.0, tw * tw, uTwinkle);
        gl_PointSize = uSize * (0.55 + aSeed.y * 0.9) * uPixelRatio / -mv.z;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying float vAlpha;
      void main() {
        float a = texture2D(uMap, gl_PointCoord).a * vAlpha * uOpacity;
        if (a < 0.004) discard;
        gl_FragColor = vec4(vec3(1.0), a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return {
    points: new THREE.Points(geometry, material),
    update: (t) => {
      uniforms.uTime.value = t;
    },
    dispose: () => map.dispose(),
  };
}

/** Polvo estelar repartido en una cáscara esférica. */
export function createStars(count: number, inner: number, outer: number, opts: ParticleOptions) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = inner + Math.random() * (outer - inner);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  return createParticles(positions, opts);
}

/** Esfera de puntos distribuidos de forma pareja (espiral de Fibonacci). */
export function createDotSphere(count: number, radius: number, opts: ParticleOptions) {
  const positions = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return createParticles(positions, opts);
}

/**
 * Halo suave tipo "atmósfera": una esfera vista desde adentro cuyo brillo cae hacia el
 * borde. Sirve para el aura de los objetos y para el resplandor de los puntos de luz.
 */
export function createFresnelGlow(radius: number, color: THREE.ColorRepresentation, intensity: number, power: number) {
  const uniforms = {
    uColor: { value: new THREE.Color(color) },
    uIntensity: { value: intensity },
    uPower: { value: power },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float f = pow(max(-dot(normalize(vNormal), normalize(vView)), 0.0), uPower) * uIntensity;
        gl_FragColor = vec4(uColor * f, f);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
  });
  return { mesh: new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 24), material), uniforms };
}

export const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
