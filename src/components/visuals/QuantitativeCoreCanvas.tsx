// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/visuals/QuantitativeCoreCanvas.tsx
// Purpose: GPU-Driven 3D Particle Core — custom GLSL point-cloud sculpture
//          with pointer parallax, scroll velocity, tone states & clean WebGL lifecycle.
// ==========================================
"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { cn } from "@/lib/cn";

export type CoreTone = "gold" | "cyan" | "emerald" | "rose" | "amber";
export type CoreVariant = "hero" | "ambient" | "cockpit" | "panel";
export type CoreShape = "sphere" | "knot" | "lattice";

export interface QuantitativeCoreCanvasProps {
  className?: string;
  tone?: CoreTone;
  variant?: CoreVariant;
  shape?: CoreShape;
  interactive?: boolean;
  opacity?: number;
}

const TONE_PAIRS: Record<CoreTone, [string, string]> = {
  gold: ["#e5b94c", "#38bdf8"],
  cyan: ["#38bdf8", "#e5b94c"],
  emerald: ["#10b981", "#38bdf8"],
  rose: ["#f43f5e", "#e5b94c"],
  amber: ["#f59e0b", "#38bdf8"],
};

const POINT_COUNTS: Record<CoreVariant, number> = {
  hero: 2600,
  ambient: 1600,
  cockpit: 2400,
  panel: 900,
};

const SHAPE_VECTORS: Record<CoreShape, [number, number, number]> = {
  sphere: [1, 0, 0],
  knot: [0, 1, 0],
  lattice: [0, 0, 1],
};

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uEnergy;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform vec3 uWeights;

  attribute vec3 aKnot;
  attribute vec3 aLattice;
  attribute float aSeed;
  attribute float aSize;
  attribute float aTone;

  varying float vTone;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    vec3 p = position * uWeights.x + aKnot * uWeights.y + aLattice * uWeights.z;
    float t = uTime * 0.32 + aSeed * 6.2831853;

    // Breathing neural shell displacement
    vec3 dir = normalize(p + 0.0001);
    float breath = sin(t + p.y * 1.35 + p.x * 0.85) * 0.20
      + cos(t * 0.72 + p.z * 1.55) * 0.13;
    p += dir * breath * (1.0 + uEnergy * 0.55);

    // Scroll-driven rotation around the vertical axis
    float angle = uScroll * 0.9 + uTime * 0.035;
    float ca = cos(angle);
    float sa = sin(angle);
    p.xz = mat2(ca, -sa, sa, ca) * p.xz;

    // Cursor parallax depth shift
    float depth = clamp((p.z + 4.5) / 9.0, 0.0, 1.0);
    p.x += uPointer.x * (0.38 + depth * 0.42);
    p.y += uPointer.y * (0.30 + depth * 0.34);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float dist = max(-mv.z, 0.45);
    float size = aSize * uSizeScale * uPixelRatio * 190.0 / dist;
    gl_PointSize = clamp(size, 1.0, 54.0);

    vTone = aTone;
    vGlow = 0.45 + 0.55 * aSize;
    vAlpha = smoothstep(15.5, 2.4, dist) * (0.40 + 0.60 * smoothstep(0.0, 0.55, aSize));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;

  varying float vTone;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 2.6);
    float halo = smoothstep(0.5, 0.08, d) * 0.26;

    vec3 color = mix(uColorA, uColorB, smoothstep(0.22, 0.88, vTone));
    float alpha = (glow + halo) * vAlpha * uOpacity;
    gl_FragColor = vec4(color * (0.82 + glow * 0.85 * vGlow), alpha);
  }
`;

function buildCoreGeometry(
  seed: number,
  count: number,
): {
  geometry: THREE.BufferGeometry;
  material: THREE.ShaderMaterial;
} {
  const random = mulberry32(seed);
  const positions = new Float32Array(count * 3);
  const knotPositions = new Float32Array(count * 3);
  const latticePositions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const tones = new Float32Array(count);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const isRing = i % 5 < 2;
    let x = 0;
    let y = 0;
    let z = 0;

    if (isRing) {
      // Thick orbital torus band — the quantitative core ring
      const theta = random() * Math.PI * 2;
      const major = 3.35 + (random() - 0.5) * 1.15;
      const minor = 0.42 + random() * 0.55;
      const phi = random() * Math.PI * 2;
      x = (major + Math.cos(phi) * minor) * Math.cos(theta);
      z = (major + Math.cos(phi) * minor) * Math.sin(theta);
      y = Math.sin(phi) * minor * 1.35 + (random() - 0.5) * 0.55;
    } else {
      // Fibonacci spherical shell — living neural point cloud
      const idx = i + 1;
      const radius = 2.1 + random() * 2.15;
      const yUnit = 1 - (idx / count) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - yUnit * yUnit));
      const theta = goldenAngle * idx;
      x = Math.cos(theta) * radiusAtY * radius;
      z = Math.sin(theta) * radiusAtY * radius;
      y = yUnit * radius * 1.06;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Shape 02 — Neural Knot (torus knot tube scatter)
    const knotT = random() * Math.PI * 2;
    const knotP = 2;
    const knotQ = 3;
    const tubeRadius = 2.15 + (random() - 0.5) * 0.85;
    const knotScale = 1.02;
    const knotSpread = 0.42;
    const kx =
      tubeRadius * (2 + Math.cos(knotQ * knotT)) * Math.cos(knotP * knotT);
    const ky = tubeRadius * Math.sin(knotQ * knotT) * 1.35;
    const kz =
      tubeRadius * (2 + Math.cos(knotQ * knotT)) * Math.sin(knotP * knotT);
    knotPositions[i * 3] =
      kx * 0.34 * knotScale + (random() - 0.5) * knotSpread;
    knotPositions[i * 3 + 1] =
      ky * 0.42 * knotScale + (random() - 0.5) * knotSpread;
    knotPositions[i * 3 + 2] =
      kz * 0.34 * knotScale + (random() - 0.5) * knotSpread;

    // Shape 03 — Depth Lattice (layered 3D grid columns)
    const gridN = 14;
    const gx = (i % gridN) / (gridN - 1) - 0.5;
    const gy = (Math.floor(i / gridN) % gridN) / (gridN - 1) - 0.5;
    const gz = (Math.floor(i / (gridN * gridN)) % gridN) / (gridN - 1) - 0.5;
    latticePositions[i * 3] = gx * 5.6 + (random() - 0.5) * 0.18;
    latticePositions[i * 3 + 1] =
      gy * 4.4 + (random() - 0.5) * 0.18 + Math.sin(gx * 7.5) * 0.35;
    latticePositions[i * 3 + 2] = gz * 5.2 + (random() - 0.5) * 0.18;

    seeds[i] = random();
    sizes[i] = 0.35 + Math.pow(random(), 1.8) * 1.15;
    tones[i] = random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("aKnot", new THREE.BufferAttribute(knotPositions, 3));
  geometry.setAttribute(
    "aLattice",
    new THREE.BufferAttribute(latticePositions, 3),
  );
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aTone", new THREE.BufferAttribute(tones, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uEnergy: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: 1 },
      uSizeScale: { value: 1 },
      uWeights: { value: new THREE.Vector3(1, 0, 0) },
      uOpacity: { value: 0.95 },
      uColorA: { value: new THREE.Color(TONE_PAIRS.gold[0]) },
      uColorB: { value: new THREE.Color(TONE_PAIRS.gold[1]) },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });

  return { geometry, material };
}

function buildOrbitalLines(): {
  group: THREE.Group;
  disposer: () => void;
} {
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const ringSpecs: Array<{ radius: number; tiltX: number; tiltZ: number }> = [
    { radius: 3.7, tiltX: Math.PI / 2.35, tiltZ: 0.22 },
    { radius: 4.15, tiltX: Math.PI / 1.72, tiltZ: -0.46 },
    { radius: 4.6, tiltX: Math.PI / 2.9, tiltZ: 0.72 },
  ];

  for (const spec of ringSpecs) {
    const segments = 160;
    const points = new Float32Array((segments + 1) * 3);
    for (let i = 0; i <= segments; i += 1) {
      const angle = (i / segments) * Math.PI * 2;
      points[i * 3] = Math.cos(angle) * spec.radius;
      points[i * 3 + 1] = 0;
      points[i * 3 + 2] = Math.sin(angle) * spec.radius;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
    const material = new THREE.LineBasicMaterial({
      color: new THREE.Color("#e5b94c"),
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    line.rotation.x = spec.tiltX;
    line.rotation.z = spec.tiltZ;
    group.add(line);
    geometries.push(geometry);
    materials.push(material);
  }

  // Fine monolith wireframe for architectural depth
  const wireGeometry = new THREE.IcosahedronGeometry(3.05, 1);
  const wireEdges = new THREE.EdgesGeometry(wireGeometry);
  wireGeometry.dispose();
  const wireMaterial = new THREE.LineBasicMaterial({
    color: new THREE.Color("#38bdf8"),
    transparent: true,
    opacity: 0.09,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const wire = new THREE.LineSegments(wireEdges, wireMaterial);
  wire.rotation.set(0.35, 0.2, 0.1);
  group.add(wire);
  geometries.push(wireEdges);
  materials.push(wireMaterial);

  return {
    group,
    disposer: () => {
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) material.dispose();
    },
  };
}

export function QuantitativeCoreCanvas({
  className,
  tone = "gold",
  variant = "ambient",
  shape = "sphere",
  interactive = true,
  opacity,
}: QuantitativeCoreCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toneRef = useRef<CoreTone>(tone);
  const shapeRef = useRef<CoreShape>(shape);
  const interactiveRef = useRef(interactive);
  const redrawRef = useRef<(() => void) | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    toneRef.current = tone;
  }, [tone]);

  useEffect(() => {
    shapeRef.current = shape;
    redrawRef.current?.();
  }, [shape]);

  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // Probe WebGL2 before invoking Three.js so unsupported environments fall
    // back silently instead of logging a renderer error into the console.
    let context: WebGL2RenderingContext | null = null;
    try {
      context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      context = null;
    }
    if (!context) {
      queueMicrotask(() => setFailed(true));
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFailed(true));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 60);
    camera.position.set(0, 0, 8.6);
    camera.lookAt(0, 0, 0);

    const { geometry, material } = buildCoreGeometry(
      variant === "hero" ? 20261 : variant === "cockpit" ? 7717 : 13371,
      POINT_COUNTS[variant],
    );
    const points = new THREE.Points(geometry, material);
    points.rotation.z = -0.14;
    scene.add(points);

    const orbitals = buildOrbitalLines();
    scene.add(orbitals.group);

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    interface CoreUniforms {
      uTime: { value: number };
      uScroll: { value: number };
      uEnergy: { value: number };
      uPointer: { value: THREE.Vector2 };
      uPixelRatio: { value: number };
      uSizeScale: { value: number };
      uWeights: { value: THREE.Vector3 };
      uOpacity: { value: number };
      uColorA: { value: THREE.Color };
      uColorB: { value: THREE.Color };
    }
    const uniforms = material.uniforms as unknown as CoreUniforms;

    uniforms.uOpacity.value = opacity ?? (variant === "cockpit" ? 0.86 : 0.95);
    uniforms.uSizeScale.value =
      variant === "hero" ? 1.0 : variant === "panel" ? 0.82 : 0.9;

    const targetColors: [THREE.Color, THREE.Color] = [
      new THREE.Color(TONE_PAIRS[toneRef.current][0]),
      new THREE.Color(TONE_PAIRS[toneRef.current][1]),
    ];

    const weightsCurrent = new THREE.Vector3(
      ...SHAPE_VECTORS[shapeRef.current],
    );
    const weightsTarget = new THREE.Vector3(...SHAPE_VECTORS[shapeRef.current]);
    uniforms.uWeights.value.copy(weightsCurrent);

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let energyTarget = 0;
    let energyCurrent = 0;
    let lastScrollY = 0;

    let width = 1;
    let height = 1;
    let rafId: number | null = null;
    let elapsed = 0;
    let lastTime = 0;
    let inView = true;
    let pageVisible = document.visibilityState !== "hidden";
    let disposed = false;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const applySize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      uniforms.uPixelRatio.value = dpr;
    };

    const updateUniforms = (time: number, snapShape = false) => {
      const pair = TONE_PAIRS[toneRef.current];
      targetColors[0].set(pair[0]);
      targetColors[1].set(pair[1]);

      const shapeVector = SHAPE_VECTORS[shapeRef.current];
      weightsTarget.set(shapeVector[0], shapeVector[1], shapeVector[2]);
      if (snapShape) {
        weightsCurrent.copy(weightsTarget);
      } else {
        weightsCurrent.lerp(weightsTarget, 0.075);
      }

      uniforms.uTime.value = time;
      uniforms.uScroll.value = scrollCurrent;
      uniforms.uEnergy.value = energyCurrent;
      uniforms.uPointer.value.set(pointerCurrent.x, pointerCurrent.y);
      uniforms.uWeights.value.copy(weightsCurrent);
      uniforms.uColorA.value.lerp(targetColors[0], 0.045);
      uniforms.uColorB.value.lerp(targetColors[1], 0.045);

      points.rotation.y = time * 0.035;
      orbitals.group.rotation.y = -time * 0.022;
      orbitals.group.rotation.x = Math.sin(time * 0.12) * 0.06;
    };

    const drawStatic = () => {
      updateUniforms(0, true);
      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      if (disposed) return;
      if (!lastTime) lastTime = now;
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      pointerCurrent.x +=
        (pointerTarget.x - pointerCurrent.x) * Math.min(1, delta * 3.2);
      pointerCurrent.y +=
        (pointerTarget.y - pointerCurrent.y) * Math.min(1, delta * 3.2);
      scrollCurrent +=
        (scrollTarget - scrollCurrent) * Math.min(1, delta * 2.4);
      energyCurrent +=
        (energyTarget - energyCurrent) * Math.min(1, delta * 2.8);
      energyTarget *= Math.max(0, 1 - delta * 0.92);

      updateUniforms(elapsed);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const shouldAnimate = () =>
      !reducedMotion && inView && pageVisible && !disposed;

    const start = () => {
      if (rafId !== null) return;
      if (!shouldAnimate()) {
        drawStatic();
        return;
      }
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const syncLoop = () => {
      if (shouldAnimate()) {
        start();
      } else {
        stop();
        drawStatic();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!interactiveRef.current) return;
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = -((event.clientY / window.innerHeight - 0.5) * 2);
    };

    const handlePointerLeave = () => {
      pointerTarget.set(0, 0);
    };

    const handleScroll = () => {
      const y = window.scrollY || 0;
      const viewport = window.innerHeight || 1;
      scrollTarget = Math.min(1.6, y / Math.max(1, viewport * 2.4));
      const velocity = Math.abs(y - lastScrollY);
      lastScrollY = y;
      energyTarget = Math.min(1.25, energyTarget + velocity / 520);
    };

    const handleVisibility = () => {
      pageVisible = document.visibilityState !== "hidden";
      syncLoop();
    };

    const handleMotionPreference = () => {
      reducedMotion = motionQuery.matches;
      syncLoop();
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.02 },
    );

    const resizeObserver = new ResizeObserver(() => {
      applySize();
      if (!shouldAnimate()) drawStatic();
    });

    applySize();
    lastScrollY = window.scrollY || 0;
    scrollTarget = Math.min(
      1.6,
      lastScrollY / Math.max(1, window.innerHeight * 2.4),
    );
    scrollCurrent = scrollTarget;

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionPreference);
    intersectionObserver.observe(container);
    resizeObserver.observe(container);

    redrawRef.current = () => {
      if (shouldAnimate()) {
        start();
      } else {
        drawStatic();
      }
    };

    syncLoop();

    return () => {
      disposed = true;
      stop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionPreference);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      redrawRef.current = null;
      geometry.dispose();
      material.dispose();
      orbitals.disposer();
      // Dispose without forceContextLoss: React Strict Mode re-runs effects on
      // the same canvas, and a force-lost context cannot be re-acquired.
      renderer.dispose();
    };
  }, [variant, opacity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("core-canvas-wrap", className)}
    >
      {failed ? (
        <div className="core-fallback" />
      ) : (
        <canvas ref={canvasRef} className="core-canvas" />
      )}
    </div>
  );
}
