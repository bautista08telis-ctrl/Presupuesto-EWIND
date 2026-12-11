import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'low-power' }) ||
      canvas.getContext('webgl', { powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export const AeroCanvas3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [disabled, setDisabled] = useState<boolean>(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || !supportsWebGL()) {
      setDisabled(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setDisabled(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07090f, 0.048);

    const camera = new THREE.PerspectiveCamera(50, width / Math.max(height, 1), 0.1, 80);
    camera.position.set(0, 2.2, 11.5);
    camera.lookAt(0, 0.4, 0);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Precision holographic horizon grid
    const gridGroup = new THREE.Group();
    gridGroup.position.set(0, -2.5, -3.5);
    rootGroup.add(gridGroup);

    const gridLineMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });

    const gridPositions: number[] = [];
    const gridHalfW = 24;
    const gridDepth = 28;
    const xSteps = 22;
    const zSteps = 16;

    for (let i = 0; i <= xSteps; i++) {
      const x = -gridHalfW + (i / xSteps) * gridHalfW * 2;
      gridPositions.push(x, 0, 5, x, 0, -gridDepth);
    }
    for (let j = 0; j <= zSteps; j++) {
      const z = 5 - (j / zSteps) * (gridDepth + 5);
      gridPositions.push(-gridHalfW, 0, z, gridHalfW, 0, z);
    }

    const gridGeometry = new THREE.BufferGeometry();
    gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPositions, 3));
    const horizonGrid = new THREE.LineSegments(gridGeometry, gridLineMaterial);
    gridGroup.add(horizonGrid);

    // 2. Curved aerodynamic airflow ribbons (Alice Blue & Plasma Cyan)
    const ribbonCount = isMobile ? 5 : 8;
    const ribbonGeometries: THREE.BufferGeometry[] = [];
    const ribbonMaterials: THREE.LineBasicMaterial[] = [];
    const ribbons: Array<{ line: THREE.Line; baseY: number; phase: number; speed: number }> = [];

    for (let r = 0; r < ribbonCount; r++) {
      const t = r / Math.max(ribbonCount - 1, 1);
      const yOffset = -0.8 + t * 3.1;
      const zOffset = -4.5 + (r % 3) * 1.9;
      const points: THREE.Vector3[] = [];
      const segments = 56;

      for (let s = 0; s <= segments; s++) {
        const u = s / segments;
        const x = -15 + u * 30;
        const crest = Math.exp(-Math.pow((u - 0.5) * 3.2, 2)) * (1.25 + t * 0.55);
        const wave = Math.sin(u * Math.PI * 2 + r * 0.7) * 0.24;
        points.push(new THREE.Vector3(x, yOffset + crest + wave, zOffset));
      }

      const curve = new THREE.CatmullRomCurve3(points);
      const curvePts = curve.getPoints(72);
      const geom = new THREE.BufferGeometry().setFromPoints(curvePts);
      const mat = new THREE.LineBasicMaterial({
        color: r % 2 === 0 ? 0x89b6e8 : 0x38bdf8,
        transparent: true,
        opacity: r % 2 === 0 ? 0.28 : 0.22,
        blending: THREE.AdditiveBlending,
      });

      const line = new THREE.Line(geom, mat);
      rootGroup.add(line);
      ribbonGeometries.push(geom);
      ribbonMaterials.push(mat);
      ribbons.push({ line, baseY: 0, phase: r * 0.9, speed: 0.45 + t * 0.35 });
    }

    // 3. Flowing luminous aerodynamic particle streams
    const particleCount = isMobile ? 160 : 280;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const lanes = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    const aliceColor = new THREE.Color(0x89b6e8);
    const plasmaColor = new THREE.Color(0x38bdf8);
    const brightInk = new THREE.Color(0xdbeafe);

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const lane = (Math.random() - 0.5) * 2;
      const x = -14 + u * 28;
      const crest = Math.exp(-Math.pow((u - 0.5) * 3.0, 2)) * 1.45;
      const y = lane * 2.1 + crest + 0.35;
      const z = -6.5 + Math.random() * 8.5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      speeds[i] = 1.6 + Math.random() * 2.4;
      lanes[i] = lane;
      phases[i] = Math.random() * Math.PI * 2;

      const mix = Math.random();
      const c = mix < 0.52 ? aliceColor : mix < 0.88 ? plasmaColor : brightInk;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.13 : 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    rootGroup.add(particles);

    // Subtle pointer / touch / scroll interactivity
    const targetPointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let scrollFactor = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetPointer.x = nx;
      targetPointer.y = ny;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Pause automatically when offscreen or hidden
    let isInView = true;
    let isDocVisible = !document.hidden;
    let animationId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      if (!isInView || !isDocVisible || !renderer) {
        animationId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      smoothPointer.x += (targetPointer.x - smoothPointer.x) * Math.min(dt * 3.5, 1);
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * Math.min(dt * 3.5, 1);

      rootGroup.rotation.y = smoothPointer.x * 0.12;
      rootGroup.rotation.x = smoothPointer.y * 0.06 + scrollFactor * 0.14;
      rootGroup.position.y = -scrollFactor * 0.65;

      // Subtle forward horizon drift
      gridGroup.position.z = -3.5 + ((elapsed * 0.8) % 2.1);

      // Gentle vertical breathing of aerodynamic ribbons
      for (let i = 0; i < ribbons.length; i++) {
        const ribbon = ribbons[i];
        ribbon.line.position.y =
          ribbon.baseY + Math.sin(elapsed * ribbon.speed + ribbon.phase) * 0.16;
      }

      // Stream particles horizontally over the aerodynamic crest
      const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        let x = arr[idx] + speeds[i] * dt;
        if (x > 14) {
          x = -14;
        }
        const u = (x + 14) / 28;
        const crest = Math.exp(-Math.pow((u - 0.5) * 3.0, 2)) * 1.45;
        const ripple = Math.sin(elapsed * 1.4 + phases[i] + u * 5.0) * 0.14;

        arr[idx] = x;
        arr[idx + 1] = lanes[i] * 2.1 + crest + ripple + 0.35;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
      animationId = window.requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (animationId === null && isInView && isDocVisible) {
        lastTime = performance.now();
        animationId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (animationId !== null) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isDocVisible = !document.hidden;
      if (isDocVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLoop();
        setDisabled(true);
      }
    };
    motionQuery.addEventListener('change', handleMotionChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect || !renderer) return;
      const nextW = Math.max(Math.round(rect.width), 1);
      const nextH = Math.max(Math.round(rect.height), 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);

      gridGeometry.dispose();
      gridLineMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      ribbonGeometries.forEach((g) => g.dispose());
      ribbonMaterials.forEach((m) => m.dispose());

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (disabled) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-no-print="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    />
  );
};
