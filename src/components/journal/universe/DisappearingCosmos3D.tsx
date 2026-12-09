import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { PROFILE } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_PROFILE } from '../../../i18n/azData';
import { isSoftwareGlRenderer, useUniverse } from './UniverseContext';

interface DisappearingCosmos3DProps {
  onReassemble: () => void;
}

/**
 * Experience 20 — The Disappearing Website.
 * When activated at the end of the journal, the diary dissolves into drifting particles
 * and stars while the camera drifts gently backward—leaving only Naila's signature
 * and her personal closing sentence, with a calm button to reassemble the journal.
 */
export const DisappearingCosmos3D: React.FC<DisappearingCosmos3DProps> = ({
  onReassemble,
}) => {
  const { isAz } = useLanguage();
  const { reducedMotion, registerHeavyWebGL, unregisterHeavyWebGL } = useUniverse();
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerHeavyWebGL('finale');
    return () => unregisterHeavyWebGL('finale');
  }, [registerHeavyWebGL, unregisterHeavyWebGL]);

  useEffect(() => {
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

    const w = Math.max(300, container.clientWidth);
    const h = Math.max(480, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 60);
    camera.position.set(0, 0, 5.2);

    // Dissolving Diary Pages -> Expanding Starfield
    const count = isSoftwareGlRenderer ? 180 : 380;
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const rose = new THREE.Color(0xf6b8d0);
    const gold = new THREE.Color(0xfde19e);
    const pearl = new THREE.Color(0xfff7fa);

    for (let i = 0; i < count; i++) {
      // Start clustered like an open diary rectangle in center, then disperse outward into stars
      pos[i * 3] = (Math.random() - 0.5) * 2.4;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.6;

      vel[i * 3] = (Math.random() - 0.5) * 0.45;
      vel[i * 3 + 1] = 0.18 + Math.random() * 0.55;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.45;

      const c = i % 3 === 0 ? gold : i % 2 === 0 ? rose : pearl;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(pos, 3);
    geo.setAttribute('position', posAttr);
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !renderer || !container) return;
      const nw = Math.max(300, container.clientWidth);
      const nh = Math.max(480, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      if (!reducedMotion) {
        // Gentle camera pullback into deeper quiet starlight
        camera.position.z = THREE.MathUtils.lerp(5.2, 9.6, Math.min(1, elapsed * 0.14));

        for (let i = 0; i < count; i++) {
          pos[i * 3] += vel[i * 3] * dt * 1.4;
          pos[i * 3 + 1] += vel[i * 3 + 1] * dt * 0.95;
          pos[i * 3 + 2] += vel[i * 3 + 2] * dt * 1.2;
          if (pos[i * 3 + 1] > 5.5) {
            pos[i * 3 + 1] = -4.2;
          }
        }
        posAttr.needsUpdate = true;
        points.rotation.y += dt * 0.04;
      }

      renderer.render(scene, camera);
      if (reducedMotion) return;
      if (isSoftwareGlRenderer) {
        frameId = window.setTimeout(tick, 80);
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
  }, [reducedMotion]);

  return (
    <div className="relative flex min-h-[560px] flex-col items-center justify-center overflow-hidden rounded-[22px] border-2 border-[#7b4d78] bg-[radial-gradient(ellipse_at_50%_38%,#2b183a_0%,#150c21_72%,#0d0715_100%)] p-8 text-center text-white shadow-2xl">
      <div ref={mountRef} aria-hidden="true" className="pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-xl space-y-6 animate-chapter-soft">
        <div className="font-mono-num text-[11px] uppercase tracking-[0.26em] text-[#f4cf96]">
          {isAz ? AZ_PROFILE.brandTitle : "Naila's Little World"}
        </div>

        {/* Fountain-pen SVG signature of Naila */}
        <svg
          viewBox="0 0 280 70"
          className="mx-auto h-16 w-64 text-[#f7bcd3] drop-shadow-[0_0_16px_rgba(247,188,211,0.55)]"
          aria-label={isAz ? 'Nailə Quliyevanın imzası' : 'Signature of Naila Guliyeva'}
        >
          <path
            d="M20 48 C24 18, 32 14, 36 44 C40 22, 50 20, 54 41 C60 30, 70 30, 74 43 C80 24, 84 14, 86 45 M96 35 C106 27, 116 35, 110 45 C104 49, 96 41, 106 35 M126 21 C124 37, 130 47, 142 37 C154 25, 156 45, 168 37 C178 29, 186 45, 200 35 C216 25, 228 45, 248 29"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="font-display text-xl tracking-wide text-[#fbe5ef]">
          {isAz ? AZ_PROFILE.fullName : PROFILE.fullName}
        </div>

        <p className="font-hand text-3xl leading-relaxed text-[#fff5fa] sm:text-4xl">
          {isAz
            ? '“Və bu da mənim dünyamdan kiçik bir parça. Vaxt ayırıb kəşf etdiyin üçün təşəkkür edirəm. ♡”'
            : "“And that's a little glimpse of my world. Thank you for taking the time to explore it. ♡”"}
        </p>

        <div className="pt-4">
          <button
            type="button"
            onClick={() => {
              journalAudio.playPageTurn();
              onReassemble();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#f3cf98]/70 bg-[#2a173b]/90 px-6 py-2.5 text-xs font-semibold text-[#ffe8c2] shadow-lg transition hover:border-[#fde3a7] hover:bg-[#3d2154] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isAz ? 'Jurnalı yenidən birləşdir ↺' : 'Reassemble the Journal ↺'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
