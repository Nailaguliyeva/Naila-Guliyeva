import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Sparkles, X, ArrowRight } from 'lucide-react';
import { JOURNAL_CHAPTERS, type JournalChapterId } from '../../../data/journalData';
import { journalAudio } from '../../../audio/journalAudio';
import { useLanguage } from '../../../i18n/LanguageContext';
import { AZ_CHAPTERS } from '../../../i18n/azData';
import { isSoftwareGlRenderer, useUniverse } from './UniverseContext';

interface GlassWorldPortal3DProps {
  open: boolean;
  onClose: () => void;
  onEnterChapter: (chapterId: JournalChapterId) => void;
}

const MINIATURE_WORLDS: Array<{
  id: JournalChapterId;
  color: number;
  labelEn: string;
  labelAz: string;
}> = [
  { id: 'home', color: 0xf6c978, labelEn: 'Warm Lamp Study', labelAz: 'İsti Lampa Otağı' },
  { id: 'about', color: 0xe694b8, labelEn: 'Dreaming Staircase', labelAz: 'Xəyallar Pilləkəni' },
  { id: 'projects', color: 0xd99b62, labelEn: 'Circuit & Robot Studio', labelAz: 'Sxem və Robot Studiyası' },
  { id: 'hobbies', color: 0xc292e6, labelEn: 'Tiny Wooden Library', labelAz: 'Kiçik Kitabxana' },
  { id: 'ocean-game', color: 0x6ec3e8, labelEn: 'Moonlit Bottle Sea', labelAz: 'Ay İşıqlı Dəniz' },
  { id: 'secret-message', color: 0xd95686, labelEn: 'Blush Wax Envelope', labelAz: 'Çəhrayı Möhürlü Zərf' },
];

/**
 * Experience 04 — A World Inside an Object.
 * An interactive 3D glass globe resting on a gilded brass pedestal containing
 * a hovering miniature chapter diorama. Tilting or selecting a world shifts the
 * miniature core inside, and stepping in zooms into the selected chapter.
 */
export const GlassWorldPortal3D: React.FC<GlassWorldPortal3DProps> = ({
  open,
  onClose,
  onEnterChapter,
}) => {
  const { isAz } = useLanguage();
  const { registerHeavyWebGL, unregisterHeavyWebGL, reducedMotion } = useUniverse();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<JournalChapterId>('ocean-game');
  const [zoomingIn, setZoomingIn] = useState(false);

  const selectedRef = useRef<JournalChapterId>(selectedId);
  selectedRef.current = selectedId;

  useEffect(() => {
    if (!open) return;
    registerHeavyWebGL('portal');
    return () => unregisterHeavyWebGL('portal');
  }, [open, registerHeavyWebGL, unregisterHeavyWebGL]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, open]);

  useEffect(() => {
    if (!open) return;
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

    const w = Math.max(260, container.clientWidth);
    const h = Math.max(260, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 40);
    camera.position.set(0, 0.45, 4.1);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGlRenderer;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.85;

    const hemi = new THREE.HemisphereLight(0xfff4f8, 0x452838, 1.1);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xffe7c4, 2.2);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const innerGlow = new THREE.PointLight(0x6ec3e8, 2.6, 5);
    innerGlow.position.set(0, 0.18, 0);
    scene.add(innerGlow);

    const root = new THREE.Group();
    scene.add(root);

    // Gilded brass pedestal beneath the glass globe
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc8924d,
      roughness: 0.25,
      metalness: 0.86,
    });
    const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.14, 0.34, 36), brassMat);
    pedBase.position.y = -1.16;
    const pedCollar = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.055, 14, 36), brassMat);
    pedCollar.rotation.x = Math.PI / 2;
    pedCollar.position.y = -0.96;
    root.add(pedBase, pedCollar);

    // Miniature inner diorama inside glass dome
    const dioramaGroup = new THREE.Group();
    dioramaGroup.position.y = -0.15;
    root.add(dioramaGroup);

    const discMat = new THREE.MeshStandardMaterial({
      color: 0x3b2546,
      roughness: 0.45,
      metalness: 0.15,
    });
    const innerDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.82, 0.14, 32), discMat);
    innerDisc.position.y = -0.58;
    dioramaGroup.add(innerDisc);

    // Floating miniature books / crystals / crescent island inside
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf6c978,
      emissive: 0x6ec3e8,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.25,
    });
    const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), coreMat);
    centerGem.position.set(0, 0.12, 0);
    dioramaGroup.add(centerGem);

    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.02, 10, 48),
      new THREE.MeshStandardMaterial({
        color: 0xffe4b8,
        emissive: 0xd984a1,
        emissiveIntensity: 0.55,
      })
    );
    orbitRing.rotation.x = Math.PI / 3;
    dioramaGroup.add(orbitRing);

    const miniBookMat = new THREE.MeshStandardMaterial({ color: 0xf8c6d8, roughness: 0.5 });
    const miniBook1 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.08), miniBookMat);
    miniBook1.position.set(-0.42, -0.35, 0.22);
    miniBook1.rotation.z = 0.2;
    const miniBook2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.08), brassMat);
    miniBook2.position.set(0.42, -0.34, -0.16);
    miniBook2.rotation.z = -0.25;
    dioramaGroup.add(miniBook1, miniBook2);

    // Translucent Glass Sphere Shell (MeshPhysicalMaterial)
    const globeMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff5fb,
      metalness: 0,
      roughness: 0.06,
      transmission: 0.92,
      transparent: true,
      opacity: 0.52,
      ior: 1.48,
      thickness: 0.35,
      clearcoat: 1.0,
      depthWrite: false,
    });
    const glassSphere = new THREE.Mesh(new THREE.SphereGeometry(1.18, 36, 36), globeMat);
    root.add(glassSphere);

    // Tiny golden stars orbiting inside sphere
    const starCount = 46;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 0.25 + Math.random() * 0.72;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffe8b6,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
    });
    const stars = new THREE.Points(starGeo, starMat);
    dioramaGroup.add(stars);

    const targetCol = new THREE.Color(0x6ec3e8);
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !renderer || !container) return;
      const nw = Math.max(260, container.clientWidth);
      const nh = Math.max(260, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;

      const world = MINIATURE_WORLDS.find((m) => m.id === selectedRef.current) || MINIATURE_WORLDS[0];
      targetCol.setHex(world.color);
      innerGlow.color.lerp(targetCol, Math.min(1, dt * 4));
      coreMat.emissive.lerp(targetCol, Math.min(1, dt * 4));

      if (!reducedMotion) {
        centerGem.rotation.y += dt * 0.9;
        centerGem.position.y = 0.12 + Math.sin(t * 1.8) * 0.08;
        orbitRing.rotation.z += dt * 0.65;
        stars.rotation.y -= dt * 0.25;
      }

      controls.update();
      renderer.render(scene, camera);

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
      controls.dispose();
      envTarget.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mt = (obj as THREE.Mesh).material;
        if (Array.isArray(mt)) mt.forEach((m) => m.dispose());
        else if (mt) mt.dispose();
      });
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [open, reducedMotion]);

  if (!open) return null;

  const activeWorldMeta = JOURNAL_CHAPTERS.find((c) => c.id === selectedId) || JOURNAL_CHAPTERS[1];
  const azWorld = AZ_CHAPTERS[selectedId];

  const handleStepInside = () => {
    journalAudio.playSparkle(4);
    setZoomingIn(true);
    window.setTimeout(() => {
      setZoomingIn(false);
      onEnterChapter(selectedId);
      onClose();
    }, 380);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAz ? 'Şüşə kürənin içindəki dünya' : 'A World Inside a Glass Globe'}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#23101b]/75 p-4"
    >
      <div
        className={`paper-vellum relative w-full max-w-3xl overflow-hidden rounded-[22px] border-2 border-[#d9ae72] p-5 shadow-[0_32px_90px_rgba(20,6,14,0.65)] transition-transform duration-300 sm:p-7 ${
          zoomingIn ? 'scale-105 opacity-0' : 'scale-100 opacity-100 animate-letter-unfold'
        }`}
      >
        <div className="flex items-start justify-between gap-3 border-b border-dashed border-[#cfa79e] pb-3">
          <div>
            <span className="font-mono-num text-[11px] font-semibold uppercase tracking-widest text-[var(--rose-accent)]">
              {isAz ? 'Obyektin İçində Bir Dünya' : 'A World Inside an Object'}
            </span>
            <h2 className="font-display text-3xl font-semibold text-[var(--ink-plum)]">
              {isAz ? 'Şüşə Kürə Portalı' : 'The Miniature Glass Globe'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAz ? 'Portalı bağla' : 'Close glass globe portal'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#d6b2c2] bg-white text-[var(--ink-plum)] hover:border-[var(--rose-accent)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* 3D Interactive Glass Globe */}
          <div className="md:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#cfa79e] bg-[radial-gradient(circle_at_50%_35%,#3d2444_0%,#1e1227_70%,#140b1b_100%)] shadow-inner">
              <div ref={mountRef} className="h-[290px] w-full cursor-grab active:cursor-grabbing" />
              <div className="pointer-events-none absolute right-3 bottom-2.5 font-mono-num text-[10px] text-[#f5d8b2]/85">
                {isAz ? 'çevirmək üçün sürüşdür ↻' : 'drag to inspect globe ↻'}
              </div>
            </div>
          </div>

          {/* World Lens Selector */}
          <div className="space-y-4 md:col-span-6">
            <p className="text-xs leading-relaxed text-[var(--ink-soft)]">
              {isAz
                ? 'Kürənin içində görmək istədiyin kiçik dünyanı seç və birbaşa o fəslə daxil ol:'
                : 'Pick a miniature chapter world shimmering inside the glass sphere, then step directly inside:'}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {MINIATURE_WORLDS.map((w) => {
                const active = w.id === selectedId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      journalAudio.playSparkle(1);
                      setSelectedId(w.id);
                    }}
                    className={`border px-3 py-2 text-left text-xs transition cursor-pointer ${
                      active
                        ? 'border-[var(--rose-accent)] bg-[#fff0f6] font-semibold text-[var(--rose-accent)] shadow-xs'
                        : 'border-[#dec0a5] bg-[#fffdf9] text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
                    }`}
                  >
                    {isAz ? w.labelAz : w.labelEn}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-dotted border-[#d6b2c2] pt-3">
              <div className="font-display text-xl font-semibold text-[var(--ink-plum)]">
                {isAz ? azWorld.label : activeWorldMeta.label}
              </div>
              <p className="font-hand text-lg text-[var(--ink-soft)]">
                {isAz ? azWorld.scrapNote : activeWorldMeta.scrapNote}
              </p>

              <button
                type="button"
                onClick={handleStepInside}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[var(--rose-accent)] px-5 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-[var(--cover-burgundy)] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isAz ? 'Bu dünyaya daxil ol' : 'Step inside this miniature world'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
