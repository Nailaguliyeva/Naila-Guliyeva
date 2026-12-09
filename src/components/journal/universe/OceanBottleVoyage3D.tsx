import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { isSoftwareGlRenderer, useUniverse } from './UniverseContext';
import { useLanguage } from '../../../i18n/LanguageContext';

interface OceanBottleVoyage3DProps {
  nickname?: string;
}

/**
 * Experience 16 — A Message Left in the Ocean.
 * Triggered STRICTLY after Formspree returns response.ok confirmation.
 * Seals the note into a 3D glass bottle floating across moonlit GLSL-displaced waves.
 */
export const OceanBottleVoyage3D: React.FC<OceanBottleVoyage3DProps> = ({ nickname }) => {
  const { isAz } = useLanguage();
  const { reducedMotion, registerHeavyWebGL, unregisterHeavyWebGL } = useUniverse();
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerHeavyWebGL('voyage');
    return () => unregisterHeavyWebGL('voyage');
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

    const w = Math.max(280, container.clientWidth);
    const h = Math.max(220, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x161c36, 0.045);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    camera.position.set(0, 1.3, 4.6);
    camera.lookAt(0, 0.35, -3);

    scene.add(new THREE.AmbientLight(0xd9cbe8, 1.0));
    const moonLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
    moonLight.position.set(-2, 5, -7);
    scene.add(moonLight);
    const roseFill = new THREE.DirectionalLight(0xf6b6d2, 1.35);
    roseFill.position.set(3, 2, 3);
    scene.add(roseFill);

    // Moon orb over horizon
    const moonMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff5e4, fog: false })
    );
    moonMesh.position.set(0, 3.1, -15);
    scene.add(moonMesh);

    // GPU Vertex Shader Ocean Surface (zero CPU normal recompute!)
    const oceanGeo = new THREE.PlaneGeometry(30, 22, 48, 36);
    oceanGeo.rotateX(-Math.PI / 2);
    const waveUniform = { value: 0 };
    const oceanMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b3759,
      emissive: 0x0b162a,
      roughness: 0.18,
      metalness: 0.18,
      clearcoat: 1.0,
      reflectivity: 0.9,
    });
    oceanMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWaveTime = waveUniform;
      shader.vertexShader =
        `uniform float uWaveTime;\n` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float w1 = sin(transformed.x * 0.65 + uWaveTime * 1.35) * 0.085;
          float w2 = cos(transformed.z * 0.8 + uWaveTime * 1.05) * 0.065;
          transformed.y += w1 + w2;`
        );
    };
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.set(0, -0.22, -4);
    scene.add(oceanMesh);

    // Sculpted Blush-Pink Glass Bottle with Cork & Inner Scroll
    const bottleGroup = new THREE.Group();
    const lathePts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.32, 0.02),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.43, 0.56),
      new THREE.Vector2(0.28, 0.82),
      new THREE.Vector2(0.14, 0.98),
      new THREE.Vector2(0.14, 1.24),
      new THREE.Vector2(0.18, 1.28),
    ];
    const bottleGeo = new THREE.LatheGeometry(lathePts, 28);
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf6a9c6,
      emissive: 0x6c2444,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.65,
      roughness: 0.08,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    bottleGroup.add(new THREE.Mesh(bottleGeo, bottleMat));

    const scroll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.54, 14),
      new THREE.MeshStandardMaterial({ color: 0xfbf0da, roughness: 0.85 })
    );
    scroll.position.set(0, 0.48, 0);
    scroll.rotation.z = -0.14;
    bottleGroup.add(scroll);

    const cork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.095, 0.22, 16),
      new THREE.MeshStandardMaterial({ color: 0xc28f58, roughness: 0.88 })
    );
    cork.position.set(0, 1.32, 0);
    bottleGroup.add(cork);

    bottleGroup.position.set(0, 0.06, 2.2);
    bottleGroup.rotation.z = 0.08;
    scene.add(bottleGroup);

    if (!reducedMotion) {
      gsap.to(bottleGroup.position, {
        z: -8.6,
        x: 0.35,
        duration: 7.5,
        ease: 'sine.inOut',
      });
      gsap.to(bottleGroup.scale, {
        x: 0.52,
        y: 0.52,
        z: 0.52,
        duration: 7.5,
        ease: 'sine.inOut',
      });
    } else {
      bottleGroup.position.set(0, 0.06, -2.5);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !renderer || !container) return;
      const nw = Math.max(280, container.clientWidth);
      const nh = Math.max(220, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      waveUniform.value += reducedMotion ? 0 : dt;

      if (!reducedMotion) {
        bottleGroup.position.y = 0.05 + Math.sin(t * 2.1) * 0.07;
        bottleGroup.rotation.z = 0.1 + Math.sin(t * 1.4) * 0.09;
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
      gsap.killTweensOf(bottleGroup.position);
      gsap.killTweensOf(bottleGroup.scale);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mt = (obj as THREE.Mesh).material;
        if (Array.isArray(mt)) mt.forEach((m) => m.dispose());
        else if (mt) mt.dispose();
      });
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [reducedMotion]);

  return (
    <div className="relative mt-5 overflow-hidden rounded-xl border-2 border-[#d8a1b6] bg-[#141c38] shadow-xl">
      <div ref={mountRef} className="h-[240px] w-full sm:h-[260px]" />
      <div className="border-t border-[#4b5b88]/60 bg-[#161f3d]/95 px-4 py-2.5 text-center font-hand text-xl text-[#fce6ef]">
        {isAz
          ? `${nickname ? `${nickname} imzalı ` : ''}məktubun şüşə qabda ay işıqlı okeana yola düşdü ♡`
          : `Your ${nickname ? `letter signed "${nickname}"` : 'message'} is sailing outward across the moonlit ocean ♡`}
      </div>
    </div>
  );
};
