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
  const boostRef = useRef(0);

  useEffect(() => {
    boostRef.current = 0.22;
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

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Subtle studio lighting for matte clay & charcoal 3D surfaces
    const ambient = new THREE.AmbientLight(0xf6f3ec, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff9ee, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa68b71, 1.1);
    rimLight.position.set(-5, -3, 4);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Matte Clay-Taupe Faceted Core
    const outerGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0xa68b71,
      roughness: 0.45,
      metalness: 0.15,
      flatShading: true,
      transparent: true,
      opacity: 0.88,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerMesh);

    // 2. Deep Charcoal Architectural Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x1e211c,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    group.add(cageMesh);

    // 3. Inner Sage-Olive Octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x5c6956,
      roughness: 0.3,
      metalness: 0.25,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    // 4. Orbital Rings (Charcoal + Linen-Cream)
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.02, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x1e211c,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, 0.4, 0);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.35, 0.014, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf6f3ec,
      transparent: true,
      opacity: 0.72,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.1, -0.5, 0);
    group.add(ring2);

    // 5. Orbiting Data Nodes (small spheres on the orbital path)
    const nodeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const nodeMatDark = new THREE.MeshStandardMaterial({
      color: 0x1e211c,
      roughness: 0.3,
    });
    const nodeMatCream = new THREE.MeshStandardMaterial({
      color: 0xf6f3ec,
      roughness: 0.25,
    });
    const nodes: THREE.Mesh[] = [];
    const nodeAngles = [0, 1.3, 2.5, 3.8, 5.1];
    nodeAngles.forEach((angle, idx) => {
      const m = new THREE.Mesh(
        nodeGeo,
        idx % 2 === 0 ? nodeMatDark : nodeMatCream
      );
      m.position.set(Math.cos(angle) * 2.05, Math.sin(angle) * 0.8, Math.sin(angle) * 2.05);
      group.add(m);
      nodes.push(m);
    });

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
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 420;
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
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;
      boostRef.current *= 0.94;

      if (!reducedMotion) {
        outerMesh.rotation.y += 0.005 + boostRef.current;
        outerMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.25;

        cageMesh.rotation.y = outerMesh.rotation.y * 0.85;
        cageMesh.rotation.x = -outerMesh.rotation.x * 0.7;

        innerMesh.rotation.y -= 0.009 + boostRef.current * 0.7;
        innerMesh.rotation.z = elapsed * 0.3;

        ring1.rotation.z = elapsed * 0.24;
        ring2.rotation.z = -elapsed * 0.18;

        group.rotation.y = currentMouse.x * 0.35;
        group.rotation.x = -currentMouse.y * 0.25;
        group.position.y = Math.sin(elapsed * 1.4) * 0.08;

        nodes.forEach((n, idx) => {
          const a = nodeAngles[idx] + elapsed * 0.45;
          n.position.set(
            Math.cos(a) * 2.15,
            Math.sin(a * 1.3) * 0.9,
            Math.sin(a) * 2.15
          );
        });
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
      outerGeo.dispose();
      outerMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMatDark.dispose();
      nodeMatCream.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, isLowPower]);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border-4 border-[#1E211C]/30 bg-gradient-to-br from-[#A68B71] to-[#6E7B68] shadow-2xl" />
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full" />;
};
