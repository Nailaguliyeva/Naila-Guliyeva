import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isSoftwareGlRenderer, useUniverse } from './UniverseContext';

interface LiquidGlassSurfaceProps {
  className?: string;
  intensity?: number;
  label?: string;
  children?: React.ReactNode;
}

/**
 * Experience 03 — Reality Distortion.
 * Real WebGL fragment-shader liquid glass lens that bends light, concentric ripples,
 * and spectral caustics smoothly underneath pointer clicks and sweeps without CSS backdrop-filter stalls.
 */
export const LiquidGlassSurface: React.FC<LiquidGlassSurfaceProps> = ({
  className = '',
  intensity = 1,
  label,
  children,
}) => {
  const { reducedMotion } = useUniverse();
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, ripple: 0 });

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container || reducedMotion) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const w = Math.max(160, container.clientWidth);
    const h = Math.max(120, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGlRenderer ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(w, h);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRippleStrength: { value: 0.35 * intensity },
      uRes: { value: new THREE.Vector2(w, h) },
    };

    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uRippleStrength;
        uniform vec2 uRes;
        varying vec2 vUv;

        void main() {
          vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
          vec2 uv = vUv;
          vec2 delta = (uv - uMouse) * aspect;
          float dist = length(delta);

          // Concentric liquid-glass wave refraction + chromatic shimmer
          float wave = sin(dist * 26.0 - uTime * 3.8) * exp(-dist * 3.4);
          vec2 refractUv = uv + normalize(delta + 0.0001) * wave * 0.042 * uRippleStrength;

          float causticA = sin(refractUv.x * 11.0 + uTime * 0.9) * cos(refractUv.y * 9.0 - uTime * 0.7);
          float causticB = sin((refractUv.x + refractUv.y) * 14.0 - uTime * 1.1);

          vec3 rose = vec3(0.95, 0.76, 0.85);
          vec3 lavender = vec3(0.82, 0.78, 0.98);
          vec3 aqua = vec3(0.70, 0.91, 0.97);
          vec3 gold = vec3(0.99, 0.90, 0.72);

          vec3 col = mix(rose, lavender, smoothstep(-0.6, 0.6, causticA));
          col = mix(col, aqua, smoothstep(-0.3, 0.8, causticB) * 0.55);
          col += gold * max(0.0, wave) * 0.45;

          float edgeRim = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x) *
                          smoothstep(0.0, 0.14, uv.y) * smoothstep(1.0, 0.86, uv.y);
          float alpha = (0.28 + abs(wave) * 0.42 + max(0.0, causticA) * 0.14) * edgeRim;
          gl_FragColor = vec4(col, clamp(alpha, 0.08, 0.78));
        }
      `,
    });

    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (disposed || !renderer || !container) return;
      const nw = Math.max(160, container.clientWidth);
      const nh = Math.max(120, container.clientHeight);
      uniforms.uRes.value.set(nw, nh);
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const tick = () => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, clock.getDelta());
      uniforms.uTime.value += dt;
      uniforms.uMouse.value.x = THREE.MathUtils.damp(
        uniforms.uMouse.value.x,
        pointerRef.current.x,
        7,
        dt
      );
      uniforms.uMouse.value.y = THREE.MathUtils.damp(
        uniforms.uMouse.value.y,
        pointerRef.current.y,
        7,
        dt
      );
      pointerRef.current.ripple = Math.max(0.35, pointerRef.current.ripple * 0.96);
      uniforms.uRippleStrength.value = pointerRef.current.ripple * intensity;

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
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
      container.innerHTML = '';
    };
  }, [intensity, reducedMotion]);

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>, boost = 0.7) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.x = (e.clientX - rect.left) / Math.max(1, rect.width);
    pointerRef.current.y = 1 - (e.clientY - rect.top) / Math.max(1, rect.height);
    pointerRef.current.ripple = Math.max(pointerRef.current.ripple, boost);
  };

  return (
    <div
      onPointerMove={(e) => handlePointer(e, 0.85)}
      onClick={(e) => handlePointer(e as unknown as React.PointerEvent<HTMLDivElement>, 1.6)}
      aria-label={label}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={canvasWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(247,196,220,0.34),rgba(196,184,244,0.28),rgba(166,224,245,0.28))]"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};
