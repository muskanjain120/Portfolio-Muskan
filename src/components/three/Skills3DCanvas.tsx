import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface Skills3DCanvasProps {
  activeTrigger?: string;
}

export const Skills3DCanvas: React.FC<Skills3DCanvasProps> = ({
  activeTrigger = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isLowPower } = useDeviceCapabilities();
  const [webglFailed, setWebglFailed] = useState(false);
  const pulseRef = useRef(0);

  useEffect(() => {
    pulseRef.current = 0.08;
  }, [activeTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isLowPower,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 1.75);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 10);

    const ambientGroup = new THREE.Group();
    scene.add(ambientGroup);

    // Subtle floating wireframe geometric silhouettes spread across the full background
    const shapes: Array<{
      mesh: THREE.Mesh;
      geo: THREE.BufferGeometry;
      mat: THREE.Material;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
    }> = [];

    const shapeConfigs = [
      { type: 'octa', pos: [-5.4, 2.5, -2.5], scale: 1.35, color: 0x6e7b68, opacity: 0.18 },
      { type: 'tetra', pos: [5.6, 2.2, -3.0], scale: 1.4, color: 0xa68b71, opacity: 0.2 },
      { type: 'icosa', pos: [-4.8, -2.6, -2.0], scale: 1.5, color: 0xa68b71, opacity: 0.16 },
      { type: 'octa', pos: [5.2, -2.4, -2.6], scale: 1.25, color: 0x1e211c, opacity: 0.12 },
      { type: 'torus', pos: [0.2, 3.2, -4.2], scale: 1.6, color: 0x6e7b68, opacity: 0.13 },
    ];

    shapeConfigs.forEach((cfg, idx) => {
      let geo: THREE.BufferGeometry;
      if (cfg.type === 'octa') {
        geo = new THREE.OctahedronGeometry(cfg.scale, 0);
      } else if (cfg.type === 'tetra') {
        geo = new THREE.TetrahedronGeometry(cfg.scale, 0);
      } else if (cfg.type === 'torus') {
        geo = new THREE.TorusGeometry(cfg.scale, 0.03, 8, 64);
      } else {
        geo = new THREE.IcosahedronGeometry(cfg.scale, 0);
      }

      const mat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        wireframe: true,
        transparent: true,
        opacity: cfg.opacity,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      ambientGroup.add(mesh);

      shapes.push({
        mesh,
        geo,
        mat,
        basePos: new THREE.Vector3(cfg.pos[0], cfg.pos[1], cfg.pos[2]),
        speed: 0.18 + idx * 0.05,
        phase: idx * 1.4,
      });
    });

    // Soft ambient floating particle motes across the entire Skills background
    const particleCount = isLowPower ? 75 : 170;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x6e7b68),
      new THREE.Color(0xa68b71),
      new THREE.Color(0x1e211c),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (document.hidden) return;

      const elapsed = clock.getElapsedTime();
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.035;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.035;
      pulseRef.current *= 0.94;

      if (!reducedMotion) {
        shapes.forEach((s) => {
          s.mesh.rotation.y += 0.002 + pulseRef.current * 0.2;
          s.mesh.rotation.x += 0.0014;
          s.mesh.position.y =
            s.basePos.y + Math.sin(elapsed * s.speed + s.phase) * 0.25;
        });

        ambientGroup.position.x = currentMouse.x * 0.35;
        ambientGroup.position.y = currentMouse.y * 0.25;

        particles.rotation.y = elapsed * 0.015 + currentMouse.x * 0.08;
        particles.rotation.x = currentMouse.y * 0.05;
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      renderFrame();
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      shapes.forEach((s) => {
        s.geo.dispose();
        s.mat.dispose();
      });
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, isLowPower]);

  if (webglFailed) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};
