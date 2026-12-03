"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createStage,
  createStars,
  createDotSphere,
  createFresnelGlow,
  softDotTexture,
  easeOutExpo,
} from "@/lib/three-stage";

/**
 * Escena de contacto: un nudo de metal pulido recorrido por "paquetes" de luz que viajan
 * por su trazado, como mensajes en camino, con un aura suave detrás. Se inclina con el
 * mouse, gira más rápido cuando el mouse se mueve y la animación de entrada arranca recién
 * cuando la sección aparece en pantalla.
 */

const P = 2;
const Q = 3;
const KNOT_RADIUS = 1.35;

/** Mismo trazado que usa THREE.TorusKnotGeometry, para que la luz siga al nudo. */
function knotPoint(u: number, target: THREE.Vector3) {
  const quOverP = (Q / P) * u;
  const cs = Math.cos(quOverP);
  target.set(
    KNOT_RADIUS * (2 + cs) * 0.5 * Math.cos(u),
    KNOT_RADIUS * (2 + cs) * 0.5 * Math.sin(u),
    KNOT_RADIUS * Math.sin(quOverP) * 0.5
  );
  return target;
}

export default function ContactScene3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const stage = createStage(mount, 7.4);
    const { scene, camera, pointer, lowPower } = stage;
    const pixelRatio = stage.renderer.getPixelRatio();

    const root = new THREE.Group();
    scene.add(root);

    // Aura detrás del nudo
    const aura = createFresnelGlow(2.9, 0xb4c3ff, 0.45, 3);
    root.add(aura.mesh);

    // Nudo de metal pulido
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(KNOT_RADIUS, 0.3, lowPower ? 180 : 320, lowPower ? 20 : 36, P, Q),
      new THREE.MeshPhysicalMaterial({
        color: 0xe6e6ec,
        metalness: 1,
        roughness: 0.08,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        iridescence: 0.3,
        iridescenceIOR: 1.3,
        envMapIntensity: 1.2,
      })
    );
    root.add(knot);

    // Paquetes de luz que recorren el nudo, cada uno con una estela que se afina
    const packets = lowPower ? 5 : 8;
    const trail = 18;
    const glow = softDotTexture();
    const packetPositions = new Float32Array(packets * trail * 3);
    const packetGeometry = new THREE.BufferGeometry();
    packetGeometry.setAttribute("position", new THREE.BufferAttribute(packetPositions, 3));
    const sizes = new Float32Array(packets * trail);
    for (let i = 0; i < packets * trail; i++) sizes[i] = 1 - (i % trail) / trail;
    packetGeometry.setAttribute("aScale", new THREE.BufferAttribute(sizes, 1));
    const packetUniforms = {
      uMap: { value: glow },
      uSize: { value: lowPower ? 170 : 200 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 0 },
    };
    const packetMaterial = new THREE.ShaderMaterial({
      uniforms: packetUniforms,
      vertexShader: /* glsl */ `
        attribute float aScale;
        uniform float uSize;
        uniform float uPixelRatio;
        varying float vFade;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (0.25 + 0.75 * aScale) * uPixelRatio / -mv.z;
          // Se ven "a través" del metal, pero los que pasan por detrás quedan más tenues
          float front = smoothstep(-8.8, -6.4, mv.z);
          vFade = aScale * mix(0.3, 1.0, front);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        uniform float uOpacity;
        varying float vFade;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          float a = tex.a * pow(vFade, 1.6) * uOpacity;
          if (a < 0.004) discard;
          // Luz fría para que contraste con el cromo: cabeza casi blanca, cola azulada
          vec3 color = mix(vec3(0.45, 0.56, 1.0), vec3(0.9, 0.94, 1.0), vFade);
          gl_FragColor = vec4(color, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const packetPoints = new THREE.Points(packetGeometry, packetMaterial);
    packetPoints.renderOrder = 10;
    root.add(packetPoints);

    // Esfera de puntos y polvo estelar
    const dots = createDotSphere(lowPower ? 220 : 440, 2.95, {
      size: 12,
      pixelRatio,
      opacity: 0.4,
      twinkle: 0.5,
    });
    root.add(dots.points);
    const stars = createStars(lowPower ? 140 : 320, 3.3, 6.5, {
      size: 19,
      pixelRatio,
      opacity: 0.7,
      twinkle: 0.85,
    });
    scene.add(stars.points);

    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(5, 6, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xc7d2fe, 14, 12);
    rim.position.set(-3, -2.5, -2);
    scene.add(rim);

    const tmp = new THREE.Vector3();
    const loopLength = Math.PI * 2 * P;
    const lastPointer = new THREE.Vector2();
    let energy = 0;
    let spin = 0;

    stage.start((t, dt) => {
      const intro = easeOutExpo(Math.min(t / 1.6, 1));
      root.scale.setScalar(0.6 + 0.4 * intro);

      // El mouse en movimiento acelera el giro y los paquetes
      const speed = dt > 0 ? pointer.distanceTo(lastPointer) / dt : 0;
      lastPointer.copy(pointer);
      energy = THREE.MathUtils.lerp(energy, Math.min(speed * 0.5, 1.5), 0.06);
      spin += dt * (1 + energy);

      knot.rotation.x = spin * 0.16;
      knot.rotation.y = spin * 0.22;
      packetPoints.rotation.copy(knot.rotation);
      packetUniforms.uOpacity.value = intro;

      const travel = t * 0.55 + spin * 0.15;
      for (let p = 0; p < packets; p++) {
        const head = (travel + (p / packets) * loopLength) % loopLength;
        for (let k = 0; k < trail; k++) {
          knotPoint(head - k * 0.04, tmp);
          const i = (p * trail + k) * 3;
          packetPositions[i] = tmp.x;
          packetPositions[i + 1] = tmp.y;
          packetPositions[i + 2] = tmp.z;
        }
      }
      packetGeometry.attributes.position.needsUpdate = true;

      aura.uniforms.uIntensity.value = (0.42 + energy * 0.12 + Math.sin(t * 0.7) * 0.04) * intro;

      dots.points.rotation.y = t * 0.05;
      dots.points.rotation.z = t * 0.03;
      dots.update(t);
      stars.points.rotation.y = -t * 0.02;
      stars.update(t);

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.4, 0.05);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.25, 0.05);
      camera.lookAt(0, 0, 0);

      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, -pointer.y * 0.25, 0.06);
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, pointer.x * 0.35, 0.06);
      root.position.y = Math.sin(t * 0.8) * 0.1;
    });

    return () => {
      glow.dispose();
      dots.dispose();
      stars.dispose();
      stage.dispose();
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full" />;
}
