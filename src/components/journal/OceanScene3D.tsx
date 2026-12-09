import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import type { OceanBottleTheme } from '../../data/journalData';
import { isSoftwareGlRenderer, useUniverse } from './universe/UniverseContext';

export type BottleStage = 'ashore' | 'uncorking' | 'revealed';

interface OceanScene3DProps {
  theme: OceanBottleTheme;
  stage: BottleStage;
  onClickBottle: () => void;
  onUncorkComplete: () => void;
}

/**
 * Generates bespoke lathe points [radius, y] for each bottle silhouette
 * so Rose, Midnight, Dream, Emerald, Lantern & Flacon bottles look distinct.
 */
function getSilhouettePoints(silhouette: OceanBottleTheme['silhouette']): THREE.Vector2[] {
  switch (silhouette) {
    case 'rose':
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.42, 0.02),
        new THREE.Vector2(0.56, 0.28),
        new THREE.Vector2(0.58, 0.62),
        new THREE.Vector2(0.45, 0.92),
        new THREE.Vector2(0.19, 1.1),
        new THREE.Vector2(0.17, 1.46),
        new THREE.Vector2(0.22, 1.52),
        new THREE.Vector2(0.16, 1.54),
      ];
    case 'midnight':
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.36, 0.02),
        new THREE.Vector2(0.41, 0.25),
        new THREE.Vector2(0.4, 0.98),
        new THREE.Vector2(0.32, 1.18),
        new THREE.Vector2(0.16, 1.32),
        new THREE.Vector2(0.15, 1.68),
        new THREE.Vector2(0.2, 1.74),
        new THREE.Vector2(0.14, 1.76),
      ];
    case 'dream':
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.34, 0.02),
        new THREE.Vector2(0.57, 0.34),
        new THREE.Vector2(0.52, 0.72),
        new THREE.Vector2(0.3, 1.05),
        new THREE.Vector2(0.16, 1.24),
        new THREE.Vector2(0.15, 1.56),
        new THREE.Vector2(0.21, 1.62),
        new THREE.Vector2(0.14, 1.64),
      ];
    case 'emerald':
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.44, 0.02),
        new THREE.Vector2(0.48, 0.14),
        new THREE.Vector2(0.48, 0.96),
        new THREE.Vector2(0.34, 1.12),
        new THREE.Vector2(0.17, 1.26),
        new THREE.Vector2(0.16, 1.58),
        new THREE.Vector2(0.22, 1.64),
        new THREE.Vector2(0.15, 1.66),
      ];
    case 'lantern':
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.4, 0.02),
        new THREE.Vector2(0.54, 0.26),
        new THREE.Vector2(0.5, 0.54),
        new THREE.Vector2(0.55, 0.8),
        new THREE.Vector2(0.34, 1.06),
        new THREE.Vector2(0.17, 1.22),
        new THREE.Vector2(0.16, 1.55),
        new THREE.Vector2(0.21, 1.61),
        new THREE.Vector2(0.15, 1.63),
      ];
    case 'flacon':
    default:
      return [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.46, 0.02),
        new THREE.Vector2(0.56, 0.36),
        new THREE.Vector2(0.53, 0.78),
        new THREE.Vector2(0.24, 1.08),
        new THREE.Vector2(0.17, 1.46),
        new THREE.Vector2(0.22, 1.52),
        new THREE.Vector2(0.16, 1.54),
      ];
  }
}

export const OceanScene3D: React.FC<OceanScene3DProps> = ({
  theme,
  stage,
  onClickBottle,
  onUncorkComplete,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const stageRef = useRef<BottleStage>(stage);
  stageRef.current = stage;

  const onClickBottleRef = useRef(onClickBottle);
  onClickBottleRef.current = onClickBottle;

  const onUncorkCompleteRef = useRef(onUncorkComplete);
  onUncorkCompleteRef.current = onUncorkComplete;

  const uncorkTriggeredRef = useRef(false);
  const bottleGroupRef = useRef<THREE.Group | null>(null);
  const corkGroupRef = useRef<THREE.Group | null>(null);
  const scrollGroupRef = useRef<THREE.Group | null>(null);

  const { registerHeavyWebGL, unregisterHeavyWebGL } = useUniverse();

  useEffect(() => {
    registerHeavyWebGL('ocean');
    return () => unregisterHeavyWebGL('ocean');
  }, [registerHeavyWebGL, unregisterHeavyWebGL]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 460;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1b233e, 0.042);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 1.55, 5.2);
    camera.lookAt(0, 0.72, 0);

    // Atmospheric Moonlight, Rose-Gold Dawn Fill & Soft Lagoon Glow
    const ambientLight = new THREE.AmbientLight(0xd9cbe8, 0.95);
    scene.add(ambientLight);

    const moonLight = new THREE.DirectionalLight(0xfff1dc, 2.3);
    moonLight.position.set(-2.5, 5.5, -6.5);
    scene.add(moonLight);

    const roseRimLight = new THREE.DirectionalLight(0xf6b6d2, 1.45);
    roseRimLight.position.set(3.8, 3.2, 3.8);
    scene.add(roseRimLight);

    const aquaFill = new THREE.PointLight(0x7be0dc, 1.6, 12);
    aquaFill.position.set(-2.4, 0.9, 2.6);
    scene.add(aquaFill);

    // Glowing Full Moon on Horizon
    const moonGeo = new THREE.SphereGeometry(0.95, 28, 28);
    const moonMat = new THREE.MeshBasicMaterial({
      color: 0xfff5e4,
      fog: false,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(-1.6, 3.6, -15.5);
    scene.add(moonMesh);

    const haloGeo = new THREE.RingGeometry(1.0, 2.1, 32);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xf7d4e6,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      fog: false,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.copy(moonMesh.position);
    haloMesh.lookAt(camera.position);
    scene.add(haloMesh);

    // GPU Vertex-Displaced Ocean Surface (avoids per-frame CPU normal recomputation)
    const oceanGeo = new THREE.PlaneGeometry(28, 20, 48, 38);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanWaveTime = { value: 0 };
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b3759,
      emissive: 0x0b162a,
      roughness: 0.16,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 0.92,
    });
    oceanMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWaveTime = oceanWaveTime;
      shader.vertexShader =
        `uniform float uWaveTime;\n` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float wA = sin(transformed.x * 0.62 + uWaveTime * 1.15) * 0.09;
          float wB = cos(transformed.z * 0.78 + uWaveTime * 0.92) * 0.07;
          transformed.y += wA + wB;`
        );
    };
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.y = -0.18;
    oceanMesh.position.z = -3.0;
    scene.add(oceanMesh);

    // Floating Atmospheric Sea-Light Particles
    const particleCount = 72;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 11;
      particlePositions[i * 3 + 1] = 0.05 + Math.random() * 3.4;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xffe8d6,
      size: 0.055,
      transparent: true,
      opacity: 0.72,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    // =========================================================================
    // SCULPTED COLOR-MATCHED GLASS BOTTLE + CORK + INTERNAL ROLLED SCROLL
    // =========================================================================
    const bottleGroup = new THREE.Group();
    bottleGroupRef.current = bottleGroup;

    const glassColor = new THREE.Color(theme.bottleGlassHex);
    const segments = theme.silhouette === 'emerald' ? 9 : 36;
    const lathePoints = getSilhouettePoints(theme.silhouette);
    const bottleGeo = new THREE.LatheGeometry(lathePoints, segments);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: glassColor,
      emissive: glassColor.clone().multiplyScalar(0.18),
      transparent: true,
      opacity: 0.58,
      roughness: 0.07,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
    bottleMesh.name = 'interactive-bottle';
    bottleGroup.add(bottleMesh);

    // Decorative Collar Ring / Charm Accent Tailored per Bottle
    const collarGeo = new THREE.TorusGeometry(0.19, 0.024, 10, 28);
    collarGeo.rotateX(Math.PI / 2);
    const collarColor =
      theme.silhouette === 'midnight'
        ? 0xdce6f7
        : theme.silhouette === 'dream'
        ? 0xd4b6f0
        : theme.silhouette === 'flacon'
        ? 0xd88864
        : 0xe6c178;
    const collarMat = new THREE.MeshStandardMaterial({
      color: collarColor,
      roughness: 0.25,
      metalness: 0.85,
    });
    const collarMesh = new THREE.Mesh(collarGeo, collarMat);
    collarMesh.position.y = theme.silhouette === 'midnight' ? 1.48 : 1.32;
    bottleGroup.add(collarMesh);

    // Subtle Charm Pendant Hanging from the Neck
    const charmGeo =
      theme.silhouette === 'midnight'
        ? new THREE.OctahedronGeometry(0.085, 0)
        : theme.silhouette === 'emerald'
        ? new THREE.CylinderGeometry(0.075, 0.075, 0.025, 6)
        : new THREE.SphereGeometry(0.075, 16, 16);
    const charmMesh = new THREE.Mesh(charmGeo, collarMat);
    charmMesh.position.set(0.21, collarMesh.position.y - 0.14, 0.12);
    bottleGroup.add(charmMesh);

    // Rolled Handwritten Letter Inside Bottle
    const scrollGroup = new THREE.Group();
    scrollGroupRef.current = scrollGroup;

    const parchmentGeo = new THREE.CylinderGeometry(0.095, 0.095, 0.72, 18);
    const parchmentMat = new THREE.MeshStandardMaterial({
      color: 0xfbf0da,
      roughness: 0.82,
      metalness: 0.0,
    });
    const parchmentMesh = new THREE.Mesh(parchmentGeo, parchmentMat);
    scrollGroup.add(parchmentMesh);

    const ribbonGeo = new THREE.CylinderGeometry(0.103, 0.103, 0.07, 18);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xa63460,
      roughness: 0.45,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    scrollGroup.add(ribbonMesh);

    scrollGroup.position.set(0.02, 0.56, 0);
    scrollGroup.rotation.z = -0.14;
    bottleGroup.add(scrollGroup);

    // Cork Stopper Seated at Top of Neck
    const corkGroup = new THREE.Group();
    corkGroupRef.current = corkGroup;
    const corkY =
      theme.silhouette === 'midnight'
        ? 1.78
        : theme.silhouette === 'emerald' || theme.silhouette === 'dream'
        ? 1.66
        : 1.56;
    const corkGeo = new THREE.CylinderGeometry(0.145, 0.115, 0.26, 20);
    const corkMat = new THREE.MeshStandardMaterial({
      color: 0xc28f58,
      roughness: 0.88,
      metalness: 0.02,
    });
    const corkMesh = new THREE.Mesh(corkGeo, corkMat);
    corkGroup.add(corkMesh);
    corkGroup.position.set(0, corkY, 0);
    bottleGroup.add(corkGroup);

    // Wash-Ashore Arrival Position
    bottleGroup.position.set(0, -0.05, reducedMotion ? 0.85 : -3.4);
    bottleGroup.rotation.z = 0.08;
    bottleGroup.rotation.x = 0.07;
    scene.add(bottleGroup);

    if (!reducedMotion) {
      gsap.to(bottleGroup.position, {
        z: 0.92,
        y: 0.02,
        duration: 1.9,
        ease: 'power3.out',
      });
    } else {
      bottleGroup.position.set(0, 0.02, 0.92);
    }

    // Raycaster for Direct 3D Bottle Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointerClick = (event: MouseEvent) => {
      if (stageRef.current !== 'ashore') return;
      const rect = renderer!.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(bottleGroup, true);
      if (hits.length > 0) {
        onClickBottleRef.current();
      }
    };

    const handlePointerMove = (event: MouseEvent) => {
      if (!renderer) return;
      if (stageRef.current !== 'ashore') {
        renderer.domElement.style.cursor = 'default';
        return;
      }
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(bottleGroup, true);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
    };

    renderer.domElement.addEventListener('click', handlePointerClick);
    renderer.domElement.addEventListener('mousemove', handlePointerMove);

    // Resize Observer
    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 760;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const t = reducedMotion ? 0 : clock.getElapsedTime();
      oceanWaveTime.value = t;

      // Drift sea-light particles softly
      if (!reducedMotion) {
        const pArr = particleGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let py = pArr.getY(i) + 0.0022;
          if (py > 3.5) py = 0.08;
          pArr.setY(i, py);
          pArr.setX(i, pArr.getX(i) + Math.sin(t * 0.5 + i) * 0.0012);
        }
        pArr.needsUpdate = true;
      }

      // Bottle floats gently in the surf
      if (stageRef.current === 'ashore') {
        bottleGroup.position.y = 0.03 + Math.sin(t * 1.45) * 0.065;
        bottleGroup.rotation.z = 0.07 + Math.sin(t * 1.1) * 0.055;
        bottleGroup.rotation.y = Math.sin(t * 0.45) * 0.25;
      }

      renderer!.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer?.domElement.removeEventListener('click', handlePointerClick);
      renderer?.domElement.removeEventListener('mousemove', handlePointerMove);
      gsap.killTweensOf(bottleGroup.position);
      gsap.killTweensOf(corkGroup.position);
      gsap.killTweensOf(scrollGroup.position);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer?.dispose();
    };
  }, [theme]);

  // Sequence 3 -> 4: Cork comes out, tiny rolled-up letter emerges smoothly
  useEffect(() => {
    if (stage !== 'uncorking') {
      uncorkTriggeredRef.current = false;
      return;
    }
    if (uncorkTriggeredRef.current) return;
    uncorkTriggeredRef.current = true;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const cork = corkGroupRef.current;
    const scroll = scrollGroupRef.current;
    const bottle = bottleGroupRef.current;

    if (reducedMotion || !cork || !scroll || !bottle) {
      window.setTimeout(() => onUncorkCompleteRef.current(), 180);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onUncorkCompleteRef.current(),
    });

    // Step 1: Straighten bottle upright softly
    tl.to(bottle.rotation, {
      z: 0,
      x: 0.04,
      y: 0.15,
      duration: 0.35,
      ease: 'power2.out',
    });

    // Step 2: Cork pops out upward & tumbles away
    tl.to(cork.position, {
      y: cork.position.y + 1.55,
      x: 0.55,
      duration: 0.45,
      ease: 'back.out(1.6)',
    });
    tl.to(
      cork.rotation,
      {
        z: -0.95,
        x: 0.4,
        duration: 0.45,
      },
      '<'
    );
    tl.to(cork.scale, {
      x: 0.01,
      y: 0.01,
      z: 0.01,
      duration: 0.25,
    });

    // Step 3: Tiny rolled parchment letter emerges from inside neck toward the viewer
    tl.to(
      scroll.position,
      {
        y: 2.05,
        z: 1.05,
        x: 0,
        duration: 0.72,
        ease: 'power3.out',
      },
      '-=0.18'
    );
    tl.to(
      scroll.rotation,
      {
        z: 0.48,
        y: Math.PI * 0.45,
        duration: 0.72,
        ease: 'power2.out',
      },
      '<'
    );
    tl.to(
      scroll.scale,
      {
        x: 1.65,
        y: 1.65,
        z: 1.65,
        duration: 0.72,
        ease: 'power2.out',
      },
      '<'
    );
  }, [stage]);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1a2442] via-[#2b375c] to-[#264b68] p-6">
        <button
          type="button"
          onClick={() => stage === 'ashore' && onClickBottle()}
          className="group flex flex-col items-center cursor-pointer"
        >
          <svg viewBox="0 0 110 175" className="h-44 w-28 drop-shadow-2xl">
            <rect x="44" y="10" width="22" height="17" rx="3" fill="#c89458" />
            <rect
              x="39"
              y="25"
              width="32"
              height="26"
              rx="4"
              fill={theme.bottleGlassHex}
              fillOpacity="0.65"
              stroke="#fff"
              strokeWidth="2"
            />
            <path
              d="M39 51 C21 63, 19 78, 19 142 C19 154, 29 160, 55 160 C81 160, 91 154, 91 142 C91 78, 89 63, 71 51 Z"
              fill={theme.bottleGlassHex}
              fillOpacity="0.68"
              stroke="#fff"
              strokeWidth="2.5"
            />
            <rect x="45" y="76" width="18" height="66" rx="5" fill="#fff8e6" transform="rotate(-9 54 109)" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-[radial-gradient(ellipse_at_45%_22%,#3a3560_0%,#1c2748_52%,#111b33_100%)]"
      aria-label={`Three-dimensional ${theme.bottleName} floating on moonlit coastal waves`}
    />
  );
};
