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
    camera.position.set(0, 0, 7.2);

    // Master group positioned slightly right on wide screens for balanced editorial framing
    const masterGroup = new THREE.Group();
    const updateGroupOffset = (w: number) => {
      if (w >= 1024) {
        masterGroup.position.set(1.55, 0.05, 0);
        masterGroup.scale.setScalar(1);
      } else if (w >= 768) {
        masterGroup.position.set(0.9, 0.15, -0.4);
        masterGroup.scale.setScalar(0.86);
      } else {
        masterGroup.position.set(0, 0.4, -1.0);
        masterGroup.scale.setScalar(0.75);
      }
    };
    updateGroupOffset(width);
    scene.add(masterGroup);

    // 1. Inner Neural Core (faceted glowing wireframe + translucent solid shell)
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x00d9ff,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreWireMat);
    masterGroup.add(coreMesh);

    const innerCoreGeo = new THREE.OctahedronGeometry(0.72, 0);
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: 0x5b8cff,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const innerCoreMesh = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    masterGroup.add(innerCoreMesh);

    // 2. Orbital Telemetry Rings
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

    const ring1 = createOrbitRing(1.92, 0.008, 0x5b8cff, 0.45, Math.PI / 2.7, 0.35);
    const ring2 = createOrbitRing(2.38, 0.006, 0x00d9ff, 0.3, -Math.PI / 3.2, -0.4);
    const ring3 = createOrbitRing(2.85, 0.005, 0x9275ff, 0.22, Math.PI / 5, 0.85);

    // 3. Connected Neural Lattice (Fibonacci sphere nodes + proximity edges)
    const nodeCount = isLowPower ? 38 : 68;
    const nodeRadius = 2.18;
    const nodePositions: THREE.Vector3[] = [];
    const nodeColors: number[] = [];
    const palette = [
      new THREE.Color(0x5b8cff),
      new THREE.Color(0x00d9ff),
      new THREE.Color(0x9275ff),
    ];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const jitter = 0.92 + ((i * 17) % 10) * 0.025;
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
      size: isLowPower ? 0.085 : 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodePoints = new THREE.Points(nodeGeo, nodeMat);
    masterGroup.add(nodePoints);

    // Connect nearby nodes
    const edgeCoords: number[] = [];
    const edgeColors: number[] = [];
    const maxDist = isLowPower ? 1.25 : 1.12;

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
            0.35 * intensity,
            0.55 * intensity,
            1.0 * intensity,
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
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    masterGroup.add(edgeLines);

    // 4. Ambient Floating Data Particles across full hero space
    const particleCount = isLowPower ? 140 : 320;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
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
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // Mouse parallax tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetMouse.x = nx;
      targetMouse.y = ny;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize observer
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

    // Pause when out of viewport or tab hidden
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
        coreMesh.rotation.y = elapsed * 0.22;
        coreMesh.rotation.x = elapsed * 0.12;

        innerCoreMesh.rotation.y = -elapsed * 0.35;
        innerCoreMesh.rotation.z = elapsed * 0.18;

        ring1.ring.rotation.z = elapsed * 0.16;
        ring2.ring.rotation.z = -elapsed * 0.12;
        ring3.ring.rotation.z = elapsed * 0.09;

        nodePoints.rotation.y = elapsed * 0.08 + currentMouse.x * 0.35;
        nodePoints.rotation.x = currentMouse.y * 0.25;

        edgeLines.rotation.y = nodePoints.rotation.y;
        edgeLines.rotation.x = nodePoints.rotation.x;

        masterGroup.rotation.y = currentMouse.x * 0.22;
        masterGroup.rotation.x = -currentMouse.y * 0.16;

        particleField.rotation.y = elapsed * 0.018 + currentMouse.x * 0.08;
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
        <div className="absolute right-[8%] top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#5B8CFF]/25 via-[#00D9FF]/15 to-[#9275FF]/25 blur-3xl" />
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
