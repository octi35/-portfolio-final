"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createStage,
  createStars,
  createDotSphere,
  createFresnelGlow,
  easeOutExpo,
} from "@/lib/three-stage";

/**
 * Escena del hero: un núcleo de "metal líquido" que ondula en la GPU, envuelto en un aura
 * suave, con anillos orbitales que dejan una estela de luz detrás de cada satélite, una
 * esfera de puntos y polvo estelar que titila. Reacciona al mouse (paralaje de cámara,
 * inclinación y energía en la superficie), al click (un pulso) y al scroll.
 */

// Ondulación de la superficie (se calcula en el vertex shader, con normales recalculadas).
const WOBBLE_GLSL = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  float wobble(vec3 p) {
    float t = uTime;
    float d = sin(p.x * 1.6 + t * 0.8) * sin(p.y * 1.9 + t * 1.0) * sin(p.z * 1.5 + t * 0.6);
    d += 0.4 * sin(p.x * 2.9 - t * 1.1 + p.z * 1.3) * sin(p.y * 2.6 + t * 0.7);
    d += 0.12 * sin(p.y * 4.7 + t * 1.4) * sin(p.z * 4.1 - t * 1.0);
    return d * uAmp;
  }
  vec3 displaceOnSphere(vec3 p) {
    vec3 n = normalize(p);
    return p + n * wobble(p);
  }
`;

function createLiquidMetal(detail: number) {
  const geometry = new THREE.IcosahedronGeometry(1.2, detail);
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xf2f2f5,
    metalness: 1,
    roughness: 0.06,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    iridescence: 0.4,
    iridescenceIOR: 1.35,
    envMapIntensity: 1.15,
  });

  const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.16 } };

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uAmp = uniforms.uAmp;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${WOBBLE_GLSL}`)
      .replace(
        "#include <beginnormal_vertex>",
        /* glsl */ `
        #include <beginnormal_vertex>
        // Normal real de la superficie deformada: se compara con dos puntos vecinos.
        vec3 nrm = normalize(position);
        vec3 tng = normalize(abs(nrm.y) < 0.99 ? cross(nrm, vec3(0.0, 1.0, 0.0)) : cross(nrm, vec3(1.0, 0.0, 0.0)));
        vec3 btg = cross(nrm, tng);
        float rad = length(position);
        float eps = 0.012;
        vec3 p0 = displaceOnSphere(position);
        vec3 p1 = displaceOnSphere(normalize(position + tng * eps) * rad);
        vec3 p2 = displaceOnSphere(normalize(position + btg * eps) * rad);
        objectNormal = normalize(cross(p1 - p0, p2 - p0));
        `
      )
      .replace("#include <begin_vertex>", "vec3 transformed = p0;");
  };
  material.customProgramCacheKey = () => "liquid-metal";

  return { mesh: new THREE.Mesh(geometry, material), uniforms };
}

/**
 * Anillo con estela: casi invisible en general y brillante justo detrás del satélite,
 * como un cometa. La posición de la cabeza se pasa en vueltas (0..1).
 */
function createCometRing(radius: number, direction: number) {
  const uniforms = {
    uHead: { value: 0 },
    uDir: { value: direction },
    uOpacity: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */ `
      varying float vAngle;
      void main() {
        vAngle = uv.x;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uHead;
      uniform float uDir;
      uniform float uOpacity;
      varying float vAngle;
      void main() {
        float behind = fract((uHead - vAngle) * uDir);
        float tail = pow(1.0 - behind, 7.0);
        float a = (0.08 + tail * 0.85) * uOpacity;
        gl_FragColor = vec4(vec3(1.0), a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008, 6, 320), material);
  return { mesh, uniforms };
}

function createOrbit(radius: number, tilt: THREE.Euler, speed: number) {
  const pivot = new THREE.Group();
  pivot.rotation.copy(tilt);

  const ring = createCometRing(radius, Math.sign(speed));
  pivot.add(ring.mesh);

  // Satélite de luz con su resplandor
  const bead = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  const glow = createFresnelGlow(0.26, 0xffffff, 0.6, 4);
  bead.add(glow.mesh);
  pivot.add(bead);

  return { pivot, bead, ring, radius, speed };
}

export default function Scene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const stage = createStage(mount, 7.2);
    const { scene, camera, pointer, lowPower } = stage;
    const pixelRatio = stage.renderer.getPixelRatio();

    const root = new THREE.Group();
    scene.add(root);

    // Núcleo de metal líquido + aura fría alrededor
    const liquid = createLiquidMetal(lowPower ? 28 : 64);
    root.add(liquid.mesh);
    const aura = createFresnelGlow(2.15, 0xb4c3ff, 0.55, 3);
    liquid.mesh.add(aura.mesh);

    // Anillos orbitales con estela
    const orbits = [
      createOrbit(1.9, new THREE.Euler(1.25, 0.2, 0.15), 0.55),
      createOrbit(2.25, new THREE.Euler(0.35, -0.6, 0.9), -0.38),
      createOrbit(2.6, new THREE.Euler(-0.9, 0.8, -0.3), 0.27),
    ];
    orbits.forEach((o) => root.add(o.pivot));

    // Esfera de puntos (reemplaza la malla de alambre) y polvo estelar
    const dots = createDotSphere(lowPower ? 260 : 520, 3.05, {
      size: 13,
      pixelRatio,
      opacity: 0.45,
      twinkle: 0.5,
    });
    root.add(dots.points);
    const stars = createStars(lowPower ? 200 : 460, 3.4, 7, {
      size: 20,
      pixelRatio,
      opacity: 0.75,
      twinkle: 0.85,
    });
    scene.add(stars.points);

    // Luces: los reflejos vienen del entorno; estas suman brillos puntuales.
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xc7d2fe, 18, 12);
    rim.position.set(-3.5, -2, -2.5);
    scene.add(rim);

    // Energía: crece cuando el mouse se mueve rápido y se disipa sola.
    // Pulso: un click sobre la escena hace "vibrar" el metal.
    let energy = 0;
    let pulse = 0;
    const lastPointer = new THREE.Vector2();
    const onPointerDown = () => {
      pulse = Math.min(pulse + 0.22, 0.3);
    };
    mount.addEventListener("pointerdown", onPointerDown);

    const TAU = Math.PI * 2;

    stage.start((t, dt) => {
      const intro = easeOutExpo(Math.min(t / 1.8, 1));

      const speed = dt > 0 ? pointer.distanceTo(lastPointer) / dt : 0;
      lastPointer.copy(pointer);
      energy = THREE.MathUtils.lerp(energy, Math.min(speed * 0.04, 0.12), 0.08);
      pulse *= Math.pow(0.08, dt);

      liquid.uniforms.uTime.value = t;
      liquid.uniforms.uAmp.value = 0.15 + energy + pulse + Math.sin(t * 0.6) * 0.02;
      liquid.mesh.rotation.y = t * 0.12;
      liquid.mesh.scale.setScalar(0.55 + 0.45 * intro);
      aura.uniforms.uIntensity.value = (0.5 + energy * 2.5 + pulse * 2 + Math.sin(t * 0.8) * 0.05) * intro;

      orbits.forEach((o, i) => {
        o.pivot.rotation.z += o.speed * dt * 0.35;
        const a = t * o.speed * 1.4 + i * 2.1;
        o.bead.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius, 0);
        o.ring.uniforms.uHead.value = a / TAU;
        const ringIntro = easeOutExpo(Math.min(Math.max((t - 0.25 * i) / 1.6, 0), 1));
        o.pivot.scale.setScalar(0.4 + 0.6 * ringIntro);
        o.ring.uniforms.uOpacity.value = ringIntro;
      });

      dots.points.rotation.y = -t * 0.04;
      dots.points.rotation.x = t * 0.02;
      dots.points.scale.setScalar(0.85 + 0.15 * intro);
      dots.update(t);
      stars.points.rotation.y = t * 0.015;
      stars.points.rotation.x = Math.sin(t * 0.1) * 0.1;
      stars.update(t);

      // Paralaje de cámara + inclinación hacia el mouse + leve deriva con el scroll
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.45, 0.05);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.3, 0.05);
      camera.lookAt(0, 0, 0);

      const scroll = Math.min(window.scrollY / window.innerHeight, 1);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -pointer.y * 0.25 + scroll * 0.5, 0.08);
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, pointer.x * 0.35 + scroll * 0.8, 0.08);
      root.position.y = Math.sin(t * 0.9) * 0.08 + scroll * 0.4;
      rim.position.x = -3.5 + pointer.x * 2;
    });

    return () => {
      mount.removeEventListener("pointerdown", onPointerDown);
      dots.dispose();
      stars.dispose();
      stage.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
