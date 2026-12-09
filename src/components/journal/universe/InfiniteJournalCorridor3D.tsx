import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isSoftwareGlRenderer, useUniverse } from './UniverseContext';

interface InfiniteJournalCorridor3DProps {
  active: boolean;
  durationMs: number;
  direction: 'next' | 'prev';
  accentHex?: number;
}

function createCorridorPageTexture(index: number, isAlt: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = isAlt ? '#f7ecf6' : '#fff9f1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ruled pink ink lines
    ctx.strokeStyle = isAlt ? 'rgba(136, 74, 146, 0.22)' : 'rgba(166, 52, 96, 0.16)';
    ctx.lineWidth = 1.5;
    for (let y = 44; y < 328; y += 22) {
      ctx.beginPath();
      ctx.moveTo(22, y);
      ctx.lineTo(234, y);
      ctx.stroke();
    }

    // Marginalia & faint handwritten strokes
    ctx.strokeStyle = isAlt ? 'rgba(92, 42, 108, 0.5)' : 'rgba(138, 44, 78, 0.45)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let l = 0; l < 5; l++) {
      const y = 66 + l * 44;
      ctx.moveTo(28, y);
      ctx.bezierCurveTo(80, y - 4, 150, y + 5, 200 - (l % 2) * 35, y - 1);
    }
    ctx.stroke();

    // Small wax dot / folio corner
    ctx.fillStyle = '#c88c4b';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(`0${(index % 6) + 1}`, 24, 28);

    ctx.strokeStyle = '#dfb5c7';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Experience 01 & 12: The Infinite Journal & Continuous Camera Journey.
 * Renders a 3D corridor of softly curved floating journal pages along a spline path
 * that the camera sweeps gracefully through during transitions.
 */
export const InfiniteJournalCorridor3D: React.FC<InfiniteJournalCorridor3DProps> = ({
  active,
  durationMs,
  direction,
  accentHex = 0xd984a1,
}) => {
  const { reducedMotion, alternateUniverseActive, registerHeavyWebGL, unregisterHeavyWebGL } =
    useUniverse();
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;
    registerHeavyWebGL('corridor');
    return () => unregisterHeavyWebGL('corridor');
  }, [active, registerHeavyWebGL, unregisterHeavyWebGL]);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGlRenderer,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = Math.max(320, window.innerWidth);
    const height = Math.max(320, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(alternateUniverseActive ? 0x1b1228 : 0xf4d8e4, 0.042);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 60);

    const ambient = new THREE.AmbientLight(0xfff4f8, 1.45);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffebc8, 1.8);
    keyLight.position.set(2, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(accentHex, 2.2, 18);
    rimLight.position.set(-2, 1.2, 2);
    scene.add(rimLight);

    // Create 6 reusable page textures and curved page planes with gentle fabric bend
    const textures = Array.from({ length: 6 }, (_, i) =>
      createCorridorPageTexture(i, alternateUniverseActive)
    );
    const materials = textures.map(
      (tex) =>
        new THREE.MeshStandardMaterial({
          map: tex,
          roughness: 0.72,
          metalness: 0.04,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.94,
        })
    );

    const baseGeo = new THREE.PlaneGeometry(1.5, 2.1, 8, 12);
    const pos = baseGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 2.1 + y * 0.9) * 0.09);
    }
    baseGeo.computeVertexNormals();

    interface PageNode {
      mesh: THREE.Mesh;
      baseZ: number;
      baseX: number;
      baseY: number;
      phase: number;
    }

    const pages: PageNode[] = [];
    const pageCount = isSoftwareGlRenderer ? 14 : 22;
    for (let i = 0; i < pageCount; i++) {
      const mesh = new THREE.Mesh(baseGeo, materials[i % materials.length]);
      const angle = i * 0.58;
      const radius = 1.65 + (i % 3) * 0.65;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle * 0.85) * 1.1;
      const pz = 3.5 - i * 1.08;
      mesh.position.set(px, py, pz);
      mesh.rotation.y = Math.cos(angle) * -0.45;
      mesh.rotation.z = Math.sin(angle) * 0.22;
      scene.add(mesh);
      pages.push({ mesh, baseZ: pz, baseX: px, baseY: py, phase: i * 0.45 });
    }

    // Continuous smooth spline for the camera flight (Experience 12)
    const startZ = direction === 'next' ? 6.2 : -11.5;
    const endZ = direction === 'next' ? -13.5 : 5.2;
    const spline = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.2, startZ),
      new THREE.Vector3(0.45, -0.18, startZ * 0.45 + endZ * 0.55),
      new THREE.Vector3(-0.32, 0.14, startZ * 0.2 + endZ * 0.8),
      new THREE.Vector3(0, 0, endZ),
    ]);

    const lookVec = new THREE.Vector3();
    const camVec = new THREE.Vector3();
    const startTime = performance.now();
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

    const tick = (now: number) => {
      if (disposed || !renderer) return;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / Math.max(600, durationMs));
      // Ease in-out cubic
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      spline.getPointAt(eased, camVec);
      camera.position.copy(camVec);

      const lookAhead = Math.min(1, eased + 0.08);
      spline.getPointAt(lookAhead, lookVec);
      camera.lookAt(lookVec.x * 0.5, lookVec.y * 0.5, lookVec.z);

      const t = elapsed * 0.0014;
      for (const p of pages) {
        p.mesh.position.y = p.baseY + Math.sin(t + p.phase) * 0.14;
        p.mesh.rotation.x = Math.sin(t * 0.8 + p.phase) * 0.08;
      }

      renderer.render(scene, camera);
      if (elapsed < durationMs && !disposed) {
        if (isSoftwareGlRenderer) {
          frameId = window.setTimeout(() => tick(performance.now()), 70);
        } else {
          frameId = window.requestAnimationFrame(tick);
        }
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      baseGeo.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [accentHex, active, alternateUniverseActive, direction, durationMs, reducedMotion]);

  if (!active || reducedMotion) return null;

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[71] overflow-hidden opacity-90"
    />
  );
};
