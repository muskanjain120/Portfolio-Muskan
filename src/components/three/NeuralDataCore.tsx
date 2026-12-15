import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface NeuralDataCoreProps {
  className?: string;
}

export const NeuralDataCore: React.FC<NeuralDataCoreProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, isLowPower } = useDeviceCapabilities();
  const [webglFailed, setWebglFailed] = useState(false);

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
    const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const masterGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      if (w >= 1024) {
        masterGroup.position.set(0.15, 0.45, -0.35);
        masterGroup.scale.setScalar(1.05);
      } else if (w >= 768) {
        masterGroup.position.set(0, 0.4, -0.6);
        masterGroup.scale.setScalar(0.88);
      } else {
        masterGroup.position.set(0, 0.55, -1.1);
        masterGroup.scale.setScalar(0.75);
      }
    };
    updateGroupOffset(width);
    scene.add(masterGroup);

    // 1. Inner Crimson & Cyan Neural Core
    const coreGeo = new THREE.IcosahedronGeometry(1.16, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0xff2e4c,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreWireMat);
    masterGroup.add(coreMesh);

    const innerCoreGeo = new THREE.OctahedronGeometry(0.72, 0);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    masterGroup.add(innerCoreMesh);

    // 2. Orbital Telemetry Rings (Crimson, Cyan, Electric Blue)
    const createOrbitRing = (
      radius: number,
      tube: number,
      color: number,
      opacity: number,
      rotX: number,
      rotY: number
    ) => {
      const geo = new THREE.TorusGeometry(radius, tube, 12, isLowPower ? 64 : 110);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
      });
      const ring = new THREE.Mesh(geo, mat);
      ring.rotation.set(rotX, rotY, 0);
      masterGroup.add(ring);
      return { ring, geo, mat };
    };

    const ring1 = createOrbitRing(1.94, 0.009, 0x00d9ff, 0.52, Math.PI / 2.6, 0.35);
    const ring2 = createOrbitRing(2.42, 0.007, 0xff2e4c, 0.44, -Math.PI / 3.1, -0.45);
    const ring3 = createOrbitRing(2.92, 0.005, 0x5b8cff, 0.28, Math.PI / 5, 0.85);

    // 3. Connected Neural Lattice (Fibonacci sphere nodes + crimson/cyan synaptic edges)
    const nodeCount = isLowPower ? 40 : 72;
    const nodeRadius = 2.22;
    const nodePositions: THREE.Vector3[] = [];
    const nodeColors: number[] = [];
    const palette = [
      new THREE.Color(0xff2e4c),
      new THREE.Color(0x00d9ff),
      new THREE.Color(0x5b8cff),
    ];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const jitter = 0.92 + ((i * 17) % 10) * 0.024;
      const x = Math.cos(theta) * r * nodeRadius * jitter;
      const z = Math.sin(theta) * r * nodeRadius * jitter;
      nodePositions.push(new THREE.Vector3(x, y * nodeRadius * jitter, z));

      const col = palette[i % palette.length];
      nodeColors.push(col.r, col.g, col.b);
    }

    const nodeFlatPositions = new Float32Array(nodeCount * 3);
    nodePositions.forEach((v, idx) => {
      nodeFlatPositions[idx * 3] = v.x;
      nodeFlatPositions[idx * 3 + 1] = v.y;
      nodeFlatPositions[idx * 3 + 2] = v.z;
    });

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodeFlatPositions, 3));
    nodeGeo.setAttribute('color', new THREE.Float32BufferAttribute(nodeColors, 3));

    const nodeMat = new THREE.PointsMaterial({
      size: isLowPower ? 0.09 : 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    masterGroup.add(nodePoints);

    const edgeCoords: number[] = [];
    const edgeColors: number[] = [];
    const maxDist = isLowPower ? 1.25 : 1.14;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = nodePositions[i].distanceTo(nodePositions[j]);
        if (d < maxDist) {
          edgeCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          const intensity = 1 - d / maxDist;
          edgeColors.push(
            1.0 * intensity,
            0.18 * intensity,
            0.3 * intensity,
            0.0,
            0.85 * intensity,
            1.0 * intensity
          );
        }
      }
    }

    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeCoords, 3));
    edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    masterGroup.add(edgeLines);

    // 4. Ambient Data Particles
    const particleCount = isLowPower ? 150 : 340;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 15;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.2;

      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.Float32BufferAttribute(pColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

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
      updateGroupOffset(w);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      if (!reducedMotion) {
        coreMesh.rotation.y = elapsed * 0.24;
        coreMesh.rotation.x = elapsed * 0.14;

        innerCoreMesh.rotation.y = -elapsed * 0.36;
        innerCoreMesh.rotation.z = elapsed * 0.2;

        ring1.ring.rotation.z = elapsed * 0.18;
        ring2.ring.rotation.z = -elapsed * 0.14;
        ring3.ring.rotation.z = elapsed * 0.1;

        nodePoints.rotation.y = elapsed * 0.09 + currentMouse.x * 0.35;
        nodePoints.rotation.x = currentMouse.y * 0.25;

        edgeLines.rotation.y = nodePoints.rotation.y;
        edgeLines.rotation.x = nodePoints.rotation.x;

        masterGroup.rotation.y = currentMouse.x * 0.24;
        masterGroup.rotation.x = -currentMouse.y * 0.18;

        particleField.rotation.y = elapsed * 0.02 + currentMouse.x * 0.08;
        particleField.rotation.x = currentMouse.y * 0.05;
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
      intersectionObserver.disconnect();

      coreGeo.dispose();
      coreWireMat.dispose();
      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      ring1.geo.dispose();
      ring1.mat.dispose();
      ring2.geo.dispose();
      ring2.mat.dispose();
      ring3.geo.dispose();
      ring3.mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, isLowPower]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div className="absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FF2E4C]/30 via-[#00D9FF]/20 to-[#5B8CFF]/25 blur-3xl" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
};
