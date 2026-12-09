import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  isSoftwareGlRenderer,
  useUniverse,
  type ParticleFormation,
} from './UniverseContext';
import type { JournalChapterId } from '../../../data/journalData';

function computeFormationTarget(
  index: number,
  total: number,
  formation: ParticleFormation
): { x: number; y: number; z: number } {
  const norm = index / Math.max(1, total);
  const angle = norm * Math.PI * 2;

  if (formation === 'butterfly') {
    const r = Math.exp(Math.sin(angle)) - 2 * Math.cos(4 * angle) + Math.pow(Math.sin((2 * angle - Math.PI) / 24), 5);
    return {
      x: Math.sin(angle) * r * 1.15,
      y: Math.cos(angle) * r * 0.95 + 0.25,
      z: (Math.sin(angle * 3) * 0.35),
    };
  }

  if (formation === 'constellation') {
    const ring = index % 3 === 0 ? 1.55 : index % 3 === 1 ? 2.55 : 3.4;
    return {
      x: Math.cos(angle * 2.0) * ring,
      y: Math.sin(angle * 3.0) * (ring * 0.56),
      z: Math.cos(angle * 5.0) * 0.4,
    };
  }

  if (formation === 'book') {
    const side = index % 2 === 0 ? -1 : 1;
    const t = (index % (total / 2)) / Math.max(1, total / 2);
    const px = side * (0.35 + t * 2.4);
    const py = Math.sin(t * Math.PI) * 0.55 - 0.15 + ((index % 5) - 2) * 0.25;
    return { x: px, y: py, z: Math.cos(t * Math.PI) * 0.4 };
  }

  if (formation === 'ocean') {
    const x = (norm - 0.5) * 9.0;
    const y = Math.sin(x * 1.4) * 0.65 - 0.4 + ((index % 4) - 1.5) * 0.22;
    return { x, y, z: Math.cos(x) * 0.4 };
  }

  // Free drifting cosmos envelope
  const spiral = norm * Math.PI * 10;
  const radius = 1.6 + norm * 4.4;
  return {
    x: Math.cos(spiral) * radius * 1.35,
    y: Math.sin(spiral * 0.7) * 3.1,
    z: ((index % 7) - 3) * 0.55,
  };
}

const CHAPTER_PALETTES: Record<JournalChapterId, { c1: number; c2: number }> = {
  toc: { c1: 0xd96b94, c2: 0xe6b877 },
  home: { c1: 0xf0a6b8, c2: 0xf6cf7c },
  about: { c1: 0xc96b9b, c2: 0xdfb9ee },
  projects: { c1: 0xd29760, c2: 0xe69db8 },
  hobbies: { c1: 0xb788d6, c2: 0xf4a8c0 },
  'ocean-game': { c1: 0x7ac3e6, c2: 0xf3bdd4 },
  'secret-message': { c1: 0xd95686, c2: 0xf5c88c },
};

/**
 * Experience 09 & 17: A Living Particle Universe + Cursor-Reactive Atmosphere.
 * Uses custom Three.js ShaderMaterial points with capped budget on mobile,
 * yielding automatically when heavy 3D sub-scenes mount to protect WebGL budgets.
 */
export const UniverseLivingBackdrop: React.FC = () => {
  const {
    currentChapterId,
    reducedMotion,
    isLowPerfDevice,
    shouldRunBackdropWebGL,
    pointerRef,
    particleFormation,
    alternateUniverseActive,
  } = useUniverse();

  const mountRef = useRef<HTMLDivElement | null>(null);
  const formationRef = useRef<ParticleFormation>(particleFormation);
  formationRef.current = particleFormation;

  const altRef = useRef<boolean>(alternateUniverseActive);
  altRef.current = alternateUniverseActive;

  const chapterRef = useRef<JournalChapterId>(currentChapterId);
  chapterRef.current = currentChapterId;

  const shouldRunRef = useRef<boolean>(shouldRunBackdropWebGL);
  shouldRunRef.current = shouldRunBackdropWebGL;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const count = isLowPerfDevice ? 85 : 190;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const width = Math.max(320, window.innerWidth);
    const height = Math.max(320, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 40);
    camera.position.set(0, 0, 8.2);

    const positions = new Float32Array(count * 3);
    const targets = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    const sizes = new Float32Array(count);
    const mixes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const init = computeFormationTarget(i, count, 'free');
      positions[i * 3] = init.x;
      positions[i * 3 + 1] = init.y;
      positions[i * 3 + 2] = init.z;
      targets[i * 3] = init.x;
      targets[i * 3 + 1] = init.y;
      targets[i * 3 + 2] = init.z;
      phases[i] = Math.random() * Math.PI * 2;
      sizes[i] = 10 + (i % 6) * 4.5;
      mixes[i] = i % 2 === 0 ? 0.15 : 0.85;
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(mixes, 1));

    const col1 = new THREE.Color(CHAPTER_PALETTES[chapterRef.current].c1);
    const col2 = new THREE.Color(CHAPTER_PALETTES[chapterRef.current].c2);
    const targetCol1 = col1.clone();
    const targetCol2 = col2.clone();

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uColorA: { value: col1 },
      uColorB: { value: col2 },
      uOpacity: { value: 0.72 },
    };

    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uPointer;
        uniform float uPixelRatio;
        attribute float aPhase;
        attribute float aSize;
        attribute float aColorMix;
        varying float vMix;
        varying float vTwinkle;

        void main() {
          vMix = aColorMix;
          vec3 p = position;
          p.x += sin(uTime * 0.45 + aPhase) * 0.14 + uPointer.x * (0.28 + aColorMix * 0.25);
          p.y += cos(uTime * 0.38 + aPhase * 1.2) * 0.14 + uPointer.y * (0.22 + aColorMix * 0.2);

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float twinkle = 0.68 + 0.32 * sin(uTime * 1.9 + aPhase * 3.0);
          vTwinkle = twinkle;
          gl_PointSize = aSize * uPixelRatio * twinkle * (7.2 / max(1.5, -mv.z));
        }
      `,
      fragmentShader: `
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uOpacity;
        varying float vMix;
        varying float vTwinkle;

        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          if (d > 0.5) discard;

          // Delicate 4-point star flare blended with soft glow halo
          float star = smoothstep(0.24, 0.0, abs(c.x) * abs(c.y) * 14.0) * smoothstep(0.5, 0.05, d);
          float halo = exp(-d * 6.2);
          float alpha = (halo * 0.58 + star * 0.55) * uOpacity * vTwinkle;

          vec3 col = mix(uColorA, uColorB, vMix);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    let lastFormation: ParticleFormation = 'free';
    const rebuildTargets = (nextFormation: ParticleFormation) => {
      for (let i = 0; i < count; i++) {
        const tgt = computeFormationTarget(i, count, nextFormation);
        targets[i * 3] = tgt.x;
        targets[i * 3 + 1] = tgt.y;
        targets[i * 3 + 2] = tgt.z;
      }
    };

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !renderer) return;
      const w = Math.max(320, window.innerWidth);
      const h = Math.max(320, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed || !renderer) return;

      if (!shouldRunRef.current) {
        frameId = window.setTimeout(() => {
          if (!disposed) frameId = window.requestAnimationFrame(tick);
        }, 240);
        return;
      }

      const dt = Math.min(0.05, clock.getDelta());
      uniforms.uTime.value += reducedMotion ? 0 : dt;

      // Update formation targets when user triggers Words Become Worlds / butterfly morph
      if (formationRef.current !== lastFormation) {
        lastFormation = formationRef.current;
        rebuildTargets(lastFormation);
      }

      // Smoothly interpolate particle positions toward target coordinates (zero allocation)
      const lerpRate = lastFormation === 'free' ? 1.8 * dt : 4.2 * dt;
      for (let i = 0; i < count * 3; i++) {
        positions[i] += (targets[i] - positions[i]) * Math.min(1, lerpRate);
      }
      posAttr.needsUpdate = true;

      // Cursor tracking smoothly
      uniforms.uPointer.value.x = THREE.MathUtils.damp(
        uniforms.uPointer.value.x,
        pointerRef.current.x,
        4.5,
        dt
      );
      uniforms.uPointer.value.y = THREE.MathUtils.damp(
        uniforms.uPointer.value.y,
        pointerRef.current.y,
        4.5,
        dt
      );

      // Update color mood cleanly for regular vs Secret Alternate Universe
      if (altRef.current) {
        targetCol1.setHex(0xf7b2cf);
        targetCol2.setHex(0xfde19a);
        uniforms.uOpacity.value = 0.86;
      } else {
        const mood = CHAPTER_PALETTES[chapterRef.current] || CHAPTER_PALETTES.toc;
        targetCol1.setHex(mood.c1);
        targetCol2.setHex(mood.c2);
        uniforms.uOpacity.value = 0.68;
      }
      col1.lerp(targetCol1, Math.min(1, dt * 3));
      col2.lerp(targetCol2, Math.min(1, dt * 3));

      renderer.render(scene, camera);

      if (reducedMotion) {
        // Render once cleanly for static cosmic atmosphere when reduced motion is preferred
        return;
      }
      if (isSoftwareGlRenderer) {
        frameId = window.setTimeout(tick, 90);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [isLowPerfDevice, pointerRef, reducedMotion]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    />
  );
};
