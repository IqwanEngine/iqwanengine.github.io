// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/visuals/CosmicNetworkBg.tsx
// Purpose: Hybrid 3D neural terrain + DSLR bokeh + 3-tier AI constellation + vertical synapse uplinks
// ==========================================
"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

export interface CosmicNetworkBgProps {
  className?: string;
}

type RGB = readonly [number, number, number];
/** 0 = distant micro-neuron, 1 = standard neuron, 2 = synaptic hub */
type Tier = 0 | 1 | 2;

interface NeuronNode {
  x: number;
  y: number;
  radius: number;
  tier: Tier;
  phase: number;
  twinkleSpeed: number;
}

interface NetworkEdge {
  a: number;
  b: number;
  tier: Tier;
  bridge: boolean;
}

interface TerrainVertex {
  u: number;
  v: number;
  jitterX: number;
  jitterZ: number;
  phase: number;
  accent: number; // 0 = cyan/sky, 1 = ice, 2 = magenta/rose, 3 = violet
  sizeBias: number;
}

interface TerrainEdge {
  a: number;
  b: number;
}

interface FarWaveDot {
  u: number;
  v: number;
  phase: number;
  size: number;
  sprite: number;
  alpha: number;
}

interface FloatingBokeh {
  x: number;
  y: number;
  radius: number;
  driftX: number;
  driftY: number;
  phase: number;
  speed: number;
  sprite: number;
  alpha: number;
  foreground: boolean;
}

interface SynapticPulse {
  active: boolean;
  edge: number;
  from: number;
  to: number;
  progress: number;
  speed: number; // CSS px per second
  tail: number; // CSS px
  wait: number; // seconds until next firing
  hops: number;
}

interface SynapseUplink {
  active: boolean;
  vertex: number; // source 3D terrain ridge peak index
  hub: number; // target Tier-2 constellation hub index
  progress: number; // 0..1 full lifecycle
  duration: number; // seconds
  wait: number; // cooldown before next firing
  curveOffset: number; // subtle horizontal bezier bow in CSS px
  triggered: boolean; // ensures hub ignition fires once per ascent
}

const SPRITE_SIZE = 64;
const STATIC_FRAME_TIME = 7.4;
const MOBILE_BREAKPOINT = 1024;
const MAX_PIXEL_RATIO = 2;
const TAU = Math.PI * 2;

// Constellation budgets (upper & right sky AI web)
const DESKTOP_NODE_COUNT = 68;
const MOBILE_NODE_COUNT = 32;
const DESKTOP_NODE_PULSES = 24;
const MOBILE_NODE_PULSES = 10;
const CONSTELLATION_MAX_HOPS = 3;
const FLARE_DURATION = 0.92;
const RIPPLE_DURATION = 0.72;
const EDGE_BUCKET_COUNT = 18;

// Vertical Synapse Uplink budgets (faint intermittent 3D-to-sky bridges)
const DESKTOP_UPLINKS = 4;
const MOBILE_UPLINKS = 2;
const UPLINK_ASCENT_END = 0.56;

// 3D Terrain & DSLR Bokeh budgets (mid & lower depth field)
const DESKTOP_COLS = 30;
const DESKTOP_ROWS = 12;
const MOBILE_COLS = 18;
const MOBILE_ROWS = 8;
const DESKTOP_FAR_DOTS = 115;
const MOBILE_FAR_DOTS = 48;
const DESKTOP_TERRAIN_PULSES = 14;
const MOBILE_TERRAIN_PULSES = 6;
const TERRAIN_MAX_HOPS = 4;
const DESKTOP_BOKEH = 20;
const MOBILE_BOKEH = 9;
const FOCAL_Z = 2.15;
const FOCAL_RANGE = 1.15;

const TONE = {
  cobalt: 0,
  ocean: 1,
  sky: 2,
  electric: 3,
  ice: 4,
  magenta: 5,
  violet: 6,
} as const;

const COLORS: readonly RGB[] = [
  [24, 72, 196], // cobalt
  [14, 165, 233], // ocean
  [56, 189, 248], // sky
  [0, 229, 255], // electric cyan
  [224, 247, 255], // ice white
  [236, 72, 153], // neon rose/magenta
  [168, 85, 247], // violet
];

// Hairline widths stay below one CSS pixel at every depth.
const EDGE_WIDTH = [0.35, 0.46, 0.58] as const;
const EDGE_ALPHA = [0.24, 0.38, 0.54] as const;
const DISTANCE_ALPHA = [1, 0.62, 0.3] as const;

// 4 batched 3D terrain mesh styles.
const TERRAIN_EDGE_STYLES = [
  { color: "rgba(37, 99, 235, 0.14)", width: 0.34 },
  { color: "rgba(56, 189, 248, 0.24)", width: 0.42 },
  { color: "rgba(0, 229, 255, 0.4)", width: 0.5 },
  { color: "rgba(186, 230, 253, 0.62)", width: 0.58 },
] as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Keeps the headline side calm: dim on the left, full strength on the right. */
function sideWeight(nx: number): number {
  return 0.12 + 0.88 * smoothstep(0.24, 0.72, nx);
}

/** Deterministic PRNG so geometry stays stable between renders. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Layered 3D wave height creating rolling holographic mountain ridges. */
function terrainHeight(u: number, v: number, time: number): number {
  const dx1 = (u - 0.64) * 3.05;
  const dz1 = (v - 0.46) * 3.35;
  const mainPeak = Math.exp(-(dx1 * dx1 + dz1 * dz1)) * 0.56;

  const dx2 = (u - 0.23) * 3.5;
  const dz2 = (v - 0.58) * 3.2;
  const leftHill = Math.exp(-(dx2 * dx2 + dz2 * dz2)) * 0.24;

  const dx3 = (u - 0.9) * 3.4;
  const dz3 = (v - 0.34) * 3.4;
  const rightHill = Math.exp(-(dx3 * dx3 + dz3 * dz3)) * 0.32;

  const swell =
    Math.sin(u * TAU * 1.45 + time * 0.26) *
      Math.cos(v * TAU * 1.1 - time * 0.2) *
      0.12 +
    Math.sin((u * 2.7 - v * 1.9) * Math.PI + time * 0.36) * 0.06 +
    Math.cos((u * 4.2 + v * 3.1) * Math.PI - time * 0.42) * 0.025;

  return mainPeak + leftHill + rightHill + swell - 0.16;
}

/** Distant blurred mountain ridge behind the main focal terrain. */
function farRidgeHeight(u: number, v: number, time: number): number {
  const dx1 = (u - 0.44) * 3.7;
  const dz1 = (v - 0.5) * 2.6;
  const centerPeak = Math.exp(-(dx1 * dx1 + dz1 * dz1)) * 0.66;

  const dx2 = (u - 0.16) * 4.0;
  const dz2 = (v - 0.45) * 2.5;
  const leftPeak = Math.exp(-(dx2 * dx2 + dz2 * dz2)) * 0.36;

  const dx3 = (u - 0.84) * 3.5;
  const dz3 = (v - 0.55) * 2.6;
  const rightPeak = Math.exp(-(dx3 * dx3 + dz3 * dz3)) * 0.46;

  const wave =
    Math.sin(u * TAU * 1.8 - time * 0.17) * 0.11 +
    Math.cos(u * TAU * 3.2 + v * 4 + time * 0.22) * 0.045;

  return centerPeak + leftPeak + rightPeak + wave + 0.04;
}

function buildConstellationNodes(random: () => number): NeuronNode[] {
  const nodes: NeuronNode[] = [];

  for (let index = 0; index < DESKTOP_NODE_COUNT; index += 1) {
    // Keep ~80% on the right and weighted toward the upper-to-mid neural sky.
    const right = index % 5 !== 4;
    let x = 0;
    let y = 0;
    let best = -1;

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidateX = right ? 0.42 + random() * 0.56 : 0.03 + random() * 0.38;
      const candidateY = 0.045 + random() * 0.69;
      let nearest = Infinity;

      for (let nodeIndex = 0; nodeIndex < nodes.length; nodeIndex += 1) {
        const node = nodes[nodeIndex]!;
        const dx = (node.x - candidateX) * 1.65;
        const dy = node.y - candidateY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < nearest) nearest = distance;
      }

      if (nearest > best) {
        best = nearest;
        x = candidateX;
        y = candidateY;
      }
    }

    const tier: Tier = index % 11 === 0 ? 2 : random() < 0.42 ? 0 : 1;
    const radius =
      tier === 2
        ? 0.96 + random() * 0.24
        : tier === 1
          ? 0.66 + random() * 0.24
          : 0.48 + random() * 0.16;

    nodes.push({
      x,
      y,
      tier,
      radius,
      phase: random() * TAU,
      twinkleSpeed: tier === 0 ? 0.22 + random() * 0.32 : 0.38 + random() * 0.7,
    });
  }

  return nodes;
}

function buildConstellationEdges(
  nodes: readonly NeuronNode[],
  count: number,
  width: number,
  height: number,
  mobile: boolean,
): NetworkEdge[] {
  const edges: NetworkEdge[] = [];
  const seen = new Set<number>();
  const maxDistance = Math.max(96, Math.min(width, height) * 0.32);

  const distance = (i: number, j: number) => {
    const dx = (nodes[i]!.x - nodes[j]!.x) * width;
    const dy = (nodes[i]!.y - nodes[j]!.y) * height;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const connect = (i: number, j: number, bridge: boolean) => {
    const low = Math.min(i, j);
    const high = Math.max(i, j);
    const key = low * count + high;
    if (seen.has(key)) return false;

    seen.add(key);
    const tierA = nodes[i]!.tier;
    const tierB = nodes[j]!.tier;
    const tier: Tier =
      tierA === 2 || tierB === 2 ? 2 : tierA === 1 || tierB === 1 ? 1 : 0;

    edges.push({ a: i, b: j, tier, bridge });
    return true;
  };

  for (let i = 0; i < count; i += 1) {
    const neighbours: Array<{ j: number; d: number }> = [];
    for (let j = 0; j < count; j += 1) {
      if (i === j) continue;
      const d = distance(i, j);
      if (d <= maxDistance) neighbours.push({ j, d });
    }

    neighbours.sort((a, b) => a.d - b.d);
    const links = mobile ? (nodes[i]!.tier === 2 ? 3 : 2) : nodes[i]!.tier === 2 ? 4 : 3;

    for (let n = 0; n < Math.min(links, neighbours.length); n += 1) {
      connect(i, neighbours[n]!.j, false);
    }
  }

  const bridgeRandom = mulberry32(0xb51d6e);
  let bridgesRemaining = mobile ? 3 : 10;

  for (let attempt = 0; attempt < 600 && bridgesRemaining > 0; attempt += 1) {
    const i = Math.floor(bridgeRandom() * count);
    const j = Math.floor(bridgeRandom() * count);
    if (i === j) continue;

    const d = distance(i, j);
    if (d > maxDistance * 1.08 && d < maxDistance * 2.05 && connect(i, j, true)) {
      bridgesRemaining -= 1;
    }
  }

  return edges;
}

function buildTerrain(
  cols: number,
  rows: number,
  random: () => number,
): { vertices: TerrainVertex[]; edges: TerrainEdge[]; adjacency: number[][] } {
  const vertices: TerrainVertex[] = [];
  const edges: TerrainEdge[] = [];
  const total = cols * rows;
  const adjacency: number[][] = Array.from({ length: total }, () => []);

  for (let r = 0; r < rows; r += 1) {
    const v = rows > 1 ? r / (rows - 1) : 0;
    for (let c = 0; c < cols; c += 1) {
      const u = cols > 1 ? c / (cols - 1) : 0;
      const edgePin = c === 0 || c === cols - 1 ? 0.25 : 1;
      const roll = random();
      const accent = roll < 0.13 ? 2 : roll < 0.22 ? 3 : roll < 0.45 ? 1 : 0;

      vertices.push({
        u,
        v,
        jitterX: (random() - 0.5) * 0.095 * edgePin,
        jitterZ: (random() - 0.5) * 0.13,
        phase: random() * TAU,
        accent,
        sizeBias: 0.72 + random() * 0.72,
      });
    }
  }

  const addEdge = (a: number, b: number) => {
    const edgeIndex = edges.length;
    edges.push({ a, b });
    adjacency[a]!.push(edgeIndex);
    adjacency[b]!.push(edgeIndex);
  };

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const i = r * cols + c;
      if (c + 1 < cols) addEdge(i, i + 1);
      if (r + 1 < rows) addEdge(i, i + cols);
      if (c + 1 < cols && r + 1 < rows) {
        if ((r + c) % 2 === 0) addEdge(i, i + cols + 1);
        else addEdge(i + 1, i + cols);
      }
    }
  }

  return { vertices, edges, adjacency };
}

function buildFarDots(count: number, random: () => number): FarWaveDot[] {
  const dots: FarWaveDot[] = [];
  for (let i = 0; i < count; i += 1) {
    const u = random();
    const v = random();
    const roll = random();
    const magentaBias = u < 0.45 ? 0.32 : 0.14;
    let sprite: number = TONE.cobalt;
    if (roll < magentaBias) {
      sprite = roll < magentaBias * 0.65 ? TONE.magenta : TONE.violet;
    } else if (roll < magentaBias + 0.36) {
      sprite = TONE.sky;
    } else if (roll < magentaBias + 0.56) {
      sprite = TONE.electric;
    }

    dots.push({
      u,
      v,
      phase: random() * TAU,
      size: 4.2 + random() * 9.5,
      sprite,
      alpha: 0.08 + random() * 0.19,
    });
  }
  return dots;
}

function buildFloatingBokeh(count: number, random: () => number): FloatingBokeh[] {
  const orbs: FloatingBokeh[] = [];
  for (let i = 0; i < count; i += 1) {
    const foreground = i % 2 === 0;
    const roll = random();
    let sprite: number = TONE.sky;
    if (roll < 0.24) sprite = TONE.magenta;
    else if (roll < 0.38) sprite = TONE.violet;
    else if (roll < 0.72) sprite = TONE.electric;
    else sprite = TONE.cobalt;

    orbs.push({
      x: 0.03 + random() * 0.94,
      y: foreground ? 0.7 + random() * 0.29 : 0.22 + random() * 0.46,
      radius: foreground ? 0.008 + random() * 0.015 : 0.0045 + random() * 0.01,
      driftX: 0.007 + random() * 0.015,
      driftY: 0.005 + random() * 0.012,
      phase: random() * TAU,
      speed: 0.07 + random() * 0.13,
      sprite,
      alpha: foreground ? 0.14 + random() * 0.2 : 0.06 + random() * 0.11,
      foreground,
    });
  }
  return orbs;
}

function createPulsePool(size: number): SynapticPulse[] {
  return Array.from({ length: size }, () => ({
    active: false,
    edge: 0,
    from: 0,
    to: 0,
    progress: 0,
    speed: 0,
    tail: 0,
    wait: 0,
    hops: 0,
  }));
}

function createUplinkPool(size: number): SynapseUplink[] {
  return Array.from({ length: size }, () => ({
    active: false,
    vertex: 0,
    hub: 0,
    progress: 0,
    duration: 1.5,
    wait: 0,
    curveOffset: 0,
    triggered: false,
  }));
}

/** Pre-renders soft radial glow once; zero per-frame shadowBlur. */
function createGlowSprite([r, g, b]: RGB): HTMLCanvasElement | null {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const center = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.94)`);
  gradient.addColorStop(0.17, `rgba(${r}, ${g}, ${b}, 0.4)`);
  gradient.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.1)`);
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

/** Photographic DSLR circular bokeh disc with delicate luminous rim. */
function createBokehSprite([r, g, b]: RGB): HTMLCanvasElement | null {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const center = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(center, center, 0, center, center, center);
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.44)`);
  gradient.addColorStop(0.62, `rgba(${r}, ${g}, ${b}, 0.38)`);
  gradient.addColorStop(0.79, `rgba(${r}, ${g}, ${b}, 0.58)`);
  gradient.addColorStop(0.89, `rgba(${r}, ${g}, ${b}, 0.2)`);
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

/** Razor-thin tapered electric signal streak (bright head on right). */
function createCometSprite(): HTMLCanvasElement | null {
  const sprite = document.createElement("canvas");
  sprite.width = 128;
  sprite.height = 12;
  const context = sprite.getContext("2d");
  if (!context) return null;

  const gradient = context.createLinearGradient(0, 0, 128, 0);
  gradient.addColorStop(0, "rgba(14, 165, 233, 0)");
  gradient.addColorStop(0.46, "rgba(34, 211, 238, 0.15)");
  gradient.addColorStop(0.82, "rgba(103, 232, 249, 0.64)");
  gradient.addColorStop(1, "rgba(240, 253, 255, 1)");

  context.fillStyle = gradient;
  context.beginPath();
  context.moveTo(0, 6);
  context.lineTo(123, 4.2);
  context.quadraticCurveTo(129, 6, 123, 7.8);
  context.closePath();
  context.fill();
  return sprite;
}

export function CosmicNetworkBg({ className }: CosmicNetworkBgProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const containerNode = containerRef.current;
    const canvasNode = canvasRef.current;
    if (!containerNode || !canvasNode) return;

    const context = canvasNode.getContext("2d", { alpha: false });
    if (!context) return;

    const container: HTMLDivElement = containerNode;
    const canvas: HTMLCanvasElement = canvasNode;
    const ctx: CanvasRenderingContext2D = context;

    const glowSprites = COLORS.map(createGlowSprite);
    const bokehSprites = COLORS.map(createBokehSprite);
    const cometSprite = createCometSprite();

    const geometryRandom = mulberry32(0x1e5a17);
    const nodes = buildConstellationNodes(geometryRandom);
    const desktopFarDots = buildFarDots(DESKTOP_FAR_DOTS, geometryRandom);
    const desktopBokeh = buildFloatingBokeh(DESKTOP_BOKEH, geometryRandom);

    // Constellation reused buffers
    const nodePosX = new Float32Array(DESKTOP_NODE_COUNT);
    const nodePosY = new Float32Array(DESKTOP_NODE_COUNT);
    const nodeFiredAt = new Float32Array(DESKTOP_NODE_COUNT);
    const nodePulses = createPulsePool(DESKTOP_NODE_PULSES);

    // Vertical Synapse Uplink reused pool
    const uplinks = createUplinkPool(DESKTOP_UPLINKS);
    let hubIndices: number[] = [];

    // 3D Terrain reused buffers
    const terrainPulses = createPulsePool(DESKTOP_TERRAIN_PULSES);
    let vertices: TerrainVertex[] = [];
    let terrainEdges: TerrainEdge[] = [];
    let terrainAdjacency: number[][] = [];
    let focalCandidates: number[] = [];
    let projX = new Float32Array(0);
    let projY = new Float32Array(0);
    let projZ = new Float32Array(0);
    let projBlur = new Float32Array(0);
    let projHeight = new Float32Array(0);
    let projScale = new Float32Array(0);
    let vertexFiredAt = new Float32Array(0);
    let terrainEdgeBucket = new Int8Array(0);

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let mobile = false;

    let nodeCount = DESKTOP_NODE_COUNT;
    let nodePulseCount = DESKTOP_NODE_PULSES;
    let terrainPulseCount = DESKTOP_TERRAIN_PULSES;
    let uplinkCount = DESKTOP_UPLINKS;
    let constEdges: NetworkEdge[] = [];
    let constAdjacency: number[][] = [];
    let constEdgeBucket = new Uint8Array(0);
    let maxConstEdgeLength = 1;

    let farDots: FarWaveDot[] = desktopFarDots;
    let floatingBokeh: FloatingBokeh[] = desktopBokeh;

    let bgGradient: CanvasGradient | null = null;
    let edgeGradient: CanvasGradient | null = null;
    let simRandom = mulberry32(0x7c0de);
    let hotspot = 0;
    let hotspotTimer = 0;

    let rafId = 0;
    let running = false;
    let visible = document.visibilityState === "visible";
    let inView = true;
    let elapsed = 0;
    let lastTime = 0;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    function drawSprite(
      list: Array<HTMLCanvasElement | null>,
      index: number,
      x: number,
      y: number,
      radius: number,
      alpha: number,
    ) {
      const sprite = list[index];
      if (!sprite || alpha <= 0.003 || radius <= 0.2) return;
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(sprite, x - radius, y - radius, radius * 2, radius * 2);
    }

    // ---- Constellation Simulation ----

    function pickConstellationNode(): number {
      const a = Math.floor(simRandom() * nodeCount);
      const b = Math.floor(simRandom() * nodeCount);
      return nodes[a]!.x > nodes[b]!.x ? a : b;
    }

    function launchConstellationPulse(
      pulse: SynapticPulse,
      from: number,
      hops: number,
      avoid: number,
    ) {
      const links = constAdjacency[from];
      if (!links || links.length === 0) {
        pulse.active = false;
        pulse.wait = 0.2 + simRandom() * 0.35;
        return;
      }

      let slot = Math.floor(simRandom() * links.length);
      if (links[slot] === avoid && links.length > 1) {
        slot = (slot + 1 + Math.floor(simRandom() * (links.length - 1))) % links.length;
      }

      const edgeIndex = links[slot]!;
      const edge = constEdges[edgeIndex]!;

      pulse.active = true;
      pulse.edge = edgeIndex;
      pulse.from = from;
      pulse.to = edge.a === from ? edge.b : edge.a;
      pulse.progress = 0;
      pulse.hops = hops;
      pulse.speed = (mobile ? 52 : 68) + simRandom() * (mobile ? 72 : 114);
      pulse.tail = 14 + simRandom() * (mobile ? 16 : 22);
      pulse.wait = 0;
    }

    function updateConstellationPositions(time: number) {
      for (let i = 0; i < nodeCount; i += 1) {
        const node = nodes[i]!;
        const sway = (node.tier === 0 ? 0.85 : node.tier === 1 ? 1.65 : 2.05) * (mobile ? 0.62 : 1);
        const pace = node.tier === 0 ? 0.52 : node.tier === 1 ? 0.82 : 1;

        nodePosX[i] = node.x * width + Math.sin(time * 0.2 * pace + node.phase) * sway;
        nodePosY[i] = node.y * height + Math.cos(time * 0.165 * pace + node.phase * 1.31) * sway;
      }
    }

    function updateConstellationPulses(delta: number, time: number) {
      hotspotTimer -= delta;
      if (hotspotTimer <= 0) {
        hotspot = pickConstellationNode();
        hotspotTimer = 1.3 + simRandom() * 2.4;
      }

      for (let i = 0; i < nodePulseCount; i += 1) {
        const pulse = nodePulses[i]!;
        if (!pulse.active) {
          pulse.wait -= delta;
          if (pulse.wait <= 0) {
            const origin = simRandom() < 0.58 ? hotspot : pickConstellationNode();
            launchConstellationPulse(pulse, origin, 0, -1);
          }
          continue;
        }

        const dx = nodePosX[pulse.to]! - nodePosX[pulse.from]!;
        const dy = nodePosY[pulse.to]! - nodePosY[pulse.from]!;
        const length = Math.sqrt(dx * dx + dy * dy);
        pulse.progress += (delta * pulse.speed) / Math.max(1, length);
        if (pulse.progress < 1) continue;

        const arrived = pulse.to;
        nodeFiredAt[arrived] = time;

        // Synaptic hubs branch incoming energy into a second pathway.
        if (nodes[arrived]!.tier === 2 && simRandom() < 0.42) {
          for (let j = 0; j < nodePulseCount; j += 1) {
            if (j !== i && !nodePulses[j]!.active) {
              launchConstellationPulse(nodePulses[j]!, arrived, 1, pulse.edge);
              break;
            }
          }
        }

        if (pulse.hops < CONSTELLATION_MAX_HOPS && simRandom() < 0.63) {
          launchConstellationPulse(pulse, arrived, pulse.hops + 1, pulse.edge);
        } else {
          pulse.active = false;
          pulse.wait = simRandom() < 0.34 ? simRandom() * 0.18 : 0.28 + simRandom() * 1.45;
        }
      }
    }

    // ---- 3D Terrain Simulation ----

    function pickFocalVertex(): number {
      if (focalCandidates.length === 0) return 0;
      const a = focalCandidates[Math.floor(simRandom() * focalCandidates.length)]!;
      const b = focalCandidates[Math.floor(simRandom() * focalCandidates.length)]!;
      return vertices[a]!.u > vertices[b]!.u ? a : b;
    }

    function launchTerrainPulse(
      pulse: SynapticPulse,
      from: number,
      hops: number,
      avoid: number,
    ) {
      const links = terrainAdjacency[from];
      if (!links || links.length === 0) {
        pulse.active = false;
        pulse.wait = 0.22 + simRandom() * 0.45;
        return;
      }

      let chosen = links[Math.floor(simRandom() * links.length)]!;
      for (let attempt = 0; attempt < 4; attempt += 1) {
        const candidate = links[Math.floor(simRandom() * links.length)]!;
        const edge = terrainEdges[candidate]!;
        const target = edge.a === from ? edge.b : edge.a;
        if (candidate !== avoid && (projBlur[target] ?? 1) < 0.6) {
          chosen = candidate;
          break;
        }
      }

      const edge = terrainEdges[chosen]!;
      pulse.active = true;
      pulse.edge = chosen;
      pulse.from = from;
      pulse.to = edge.a === from ? edge.b : edge.a;
      pulse.progress = 0;
      pulse.hops = hops;
      pulse.speed = (mobile ? 60 : 80) + simRandom() * (mobile ? 70 : 116);
      pulse.tail = 13 + simRandom() * (mobile ? 13 : 20);
      pulse.wait = 0;
    }

    function projectTerrain(time: number) {
      const fov = Math.max(width * 0.6, height * 0.76);
      // Positioned slightly lower so the upper-right AI constellation breathes cleanly above.
      const horizonY = height * (mobile ? 0.56 : 0.54);
      const camY = 0.96;
      const halfW = width * 0.5;

      for (let i = 0; i < vertices.length; i += 1) {
        const vert = vertices[i]!;
        const z = 0.84 + vert.v * 3.1 + vert.jitterZ;
        const span = 2.8 + vert.v * 4.4;
        const x = (vert.u - 0.5) * span + vert.jitterX;
        const h = terrainHeight(vert.u, vert.v, time);
        const invZ = fov / Math.max(0.25, z);

        projX[i] = halfW + x * invZ;
        projY[i] = horizonY - (h - camY) * invZ;
        projZ[i] = z;
        projHeight[i] = h;
        projScale[i] = invZ / fov;
        projBlur[i] = clamp(Math.abs(z - FOCAL_Z) / FOCAL_RANGE, 0, 1);
      }
    }

    function updateTerrainPulses(delta: number, time: number) {
      for (let i = 0; i < terrainPulseCount; i += 1) {
        const pulse = terrainPulses[i]!;
        if (!pulse.active) {
          pulse.wait -= delta;
          if (pulse.wait <= 0) {
            launchTerrainPulse(pulse, pickFocalVertex(), 0, -1);
          }
          continue;
        }

        const dx = projX[pulse.to]! - projX[pulse.from]!;
        const dy = projY[pulse.to]! - projY[pulse.from]!;
        const dist = Math.sqrt(dx * dx + dy * dy);
        pulse.progress += (delta * pulse.speed) / Math.max(1, dist);
        if (pulse.progress < 1) continue;

        const arrived = pulse.to;
        vertexFiredAt[arrived] = time;

        if (pulse.hops < TERRAIN_MAX_HOPS && (projBlur[arrived] ?? 1) < 0.58 && simRandom() < 0.7) {
          launchTerrainPulse(pulse, arrived, pulse.hops + 1, pulse.edge);
        } else {
          pulse.active = false;
          pulse.wait = simRandom() < 0.36 ? simRandom() * 0.18 : 0.25 + simRandom() * 1.15;
        }
      }
    }

    // ---- Vertical Synapse Uplinks (3D Ridge Peaks -> Tier-2 Sky Hubs) ----

    function isHubTargeted(hubIndex: number, ignoreSlot: number): boolean {
      for (let i = 0; i < uplinkCount; i += 1) {
        if (i !== ignoreSlot && uplinks[i]!.active && uplinks[i]!.hub === hubIndex) {
          return true;
        }
      }
      return false;
    }

    function launchUplink(uplink: SynapseUplink, slotIndex: number, time: number): boolean {
      if (hubIndices.length === 0 || focalCandidates.length === 0) {
        uplink.active = false;
        uplink.wait = 1.2;
        return false;
      }

      // Pick a Tier-2 hub, preferring one not already receiving a beam.
      let chosenHub = hubIndices[Math.floor(simRandom() * hubIndices.length)]!;
      for (let attempt = 0; attempt < 4; attempt += 1) {
        const candidate = hubIndices[Math.floor(simRandom() * hubIndices.length)]!;
        if (!isHubTargeted(candidate, slotIndex)) {
          chosenHub = candidate;
          break;
        }
      }

      const hubX = nodePosX[chosenHub]!;
      const hubY = nodePosY[chosenHub]!;
      const maxHorizDist = Math.max(110, width * (mobile ? 0.34 : 0.24));

      // Score focal terrain ridge peaks below & horizontally near the chosen hub.
      let bestVertex = -1;
      let bestScore = -Infinity;

      for (let i = 0; i < focalCandidates.length; i += 1) {
        const vIdx = focalCandidates[i]!;
        if ((projBlur[vIdx] ?? 1) > 0.48) continue;

        const vx = projX[vIdx]!;
        const vy = projY[vIdx]!;
        if (vx < 0 || vx > width) continue;

        const dy = vy - hubY;
        if (dy < 36) continue; // must travel upward from ridge to sky hub

        const dx = Math.abs(vx - hubX);
        if (dx > maxHorizDist) continue;

        const h = projHeight[vIdx]!;
        if (h < 0.02) continue; // only fire from elevated ridge peaks

        const proximity = 1 - dx / maxHorizDist;
        const score = h * 1.65 + proximity * 0.95 + simRandom() * 0.22;
        if (score > bestScore) {
          bestScore = score;
          bestVertex = vIdx;
        }
      }

      if (bestVertex < 0) {
        uplink.active = false;
        uplink.wait = 0.45 + simRandom() * 0.7;
        return false;
      }

      const dxSigned = hubX - projX[bestVertex]!;
      uplink.active = true;
      uplink.vertex = bestVertex;
      uplink.hub = chosenHub;
      uplink.progress = 0;
      uplink.duration = 1.25 + simRandom() * 0.85;
      uplink.wait = 0;
      uplink.curveOffset = (simRandom() < 0.5 ? -1 : 1) * (10 + simRandom() * 22) + dxSigned * 0.08;
      uplink.triggered = false;

      // Ignite the launch peak vertex on the 3D ridge.
      vertexFiredAt[bestVertex] = time;
      return true;
    }

    function updateUplinks(delta: number, time: number) {
      for (let i = 0; i < uplinkCount; i += 1) {
        const uplink = uplinks[i]!;
        if (!uplink.active) {
          uplink.wait -= delta;
          if (uplink.wait <= 0) {
            launchUplink(uplink, i, time);
          }
          continue;
        }

        uplink.progress += delta / uplink.duration;

        // Moment the beam strikes the Tier-2 hub: trigger hub flare, ripple, and a sky pulse.
        if (!uplink.triggered && uplink.progress >= UPLINK_ASCENT_END) {
          uplink.triggered = true;
          nodeFiredAt[uplink.hub] = time;

          for (let j = 0; j < nodePulseCount; j += 1) {
            if (!nodePulses[j]!.active) {
              launchConstellationPulse(nodePulses[j]!, uplink.hub, 0, -1);
              break;
            }
          }
        }

        if (uplink.progress >= 1) {
          uplink.active = false;
          uplink.wait = 1.3 + simRandom() * 3.1;
        }
      }
    }

    function seedAllSignals(time: number) {
      simRandom = mulberry32(0x7c0de);
      hotspot = pickConstellationNode();
      hotspotTimer = 1.45;
      nodeFiredAt.fill(-100);
      vertexFiredAt.fill(-100);

      for (let i = 0; i < nodePulseCount; i += 1) {
        launchConstellationPulse(nodePulses[i]!, pickConstellationNode(), 0, -1);
        nodePulses[i]!.progress = 0.2 + simRandom() * 0.64;
      }

      let hubIndex = 0;
      for (let i = 0; i < nodeCount; i += 1) {
        if (nodes[i]!.tier === 2 && nodes[i]!.x > 0.45) {
          nodeFiredAt[i] = time - 0.14 - (hubIndex % 4) * 0.13;
          hubIndex += 1;
        }
      }

      for (let i = 0; i < terrainPulseCount; i += 1) {
        launchTerrainPulse(terrainPulses[i]!, pickFocalVertex(), 0, -1);
        terrainPulses[i]!.progress = 0.15 + simRandom() * 0.7;
      }

      for (let i = 0; i < focalCandidates.length; i += 11) {
        const idx = focalCandidates[i]!;
        vertexFiredAt[idx] = time - 0.16 - (i % 4) * 0.12;
      }

      // Seed intermittent vertical uplinks: half mid-flight, half staggered in cooldown.
      for (let i = 0; i < uplinkCount; i += 1) {
        const uplink = uplinks[i]!;
        uplink.active = false;
        if (i < Math.ceil(uplinkCount * 0.5)) {
          if (launchUplink(uplink, i, time)) {
            uplink.progress = 0.18 + i * 0.19;
          }
        } else {
          uplink.wait = 0.8 + i * 0.95;
        }
      }
    }

    // ---- Drawing Layers ----

    function drawAtmosphere(time: number) {
      const longSide = Math.max(width, height);

      drawSprite(glowSprites, TONE.cobalt, width * 0.72, height * 0.46, longSide * 0.46, mobile ? 0.16 : 0.22);
      drawSprite(glowSprites, TONE.electric, width * 0.66, height * 0.56, longSide * 0.23, mobile ? 0.06 : 0.095);
      drawSprite(glowSprites, TONE.sky, width * 0.74, height * 0.18, longSide * 0.24, mobile ? 0.035 : 0.055);
      drawSprite(glowSprites, TONE.magenta, width * 0.2, height * 0.54, longSide * 0.19, mobile ? 0.038 : 0.062);

      for (let i = 0; i < floatingBokeh.length; i += 1) {
        const orb = floatingBokeh[i]!;
        if (orb.foreground) continue;
        const x = (orb.x + Math.sin(time * orb.speed + orb.phase) * orb.driftX) * width;
        const y = (orb.y + Math.cos(time * orb.speed * 0.8 + orb.phase) * orb.driftY) * height;
        const breathe = 0.78 + 0.22 * Math.sin(time * 0.45 + orb.phase);
        drawSprite(bokehSprites, orb.sprite, x, y, orb.radius * longSide, orb.alpha * breathe);
      }
    }

    function drawFarBlurredRidge(time: number) {
      const fov = Math.max(width * 0.6, height * 0.76);
      const horizonY = height * (mobile ? 0.52 : 0.49);
      const camY = 0.92;
      const halfW = width * 0.5;

      for (let i = 0; i < farDots.length; i += 1) {
        const dot = farDots[i]!;
        const z = 3.2 + dot.v * 1.4;
        const span = 5.4 + dot.v * 2.2;
        const x = (dot.u - 0.5) * span;
        const h = farRidgeHeight(dot.u, dot.v, time);
        const invZ = fov / z;

        const sx = halfW + x * invZ;
        const sy = horizonY - (h - camY) * invZ;
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        const shimmer = 0.74 + 0.26 * Math.sin(time * 0.65 + dot.phase);
        const radius = dot.size * (mobile ? 0.75 : 1) * (1.25 - dot.v * 0.35);
        drawSprite(bokehSprites, dot.sprite, sx, sy, radius, dot.alpha * shimmer);
      }
    }

    function drawTerrainEdges() {
      for (let i = 0; i < terrainEdges.length; i += 1) {
        const edge = terrainEdges[i]!;
        const blur = (projBlur[edge.a]! + projBlur[edge.b]!) * 0.5;
        if (blur > 0.72) {
          terrainEdgeBucket[i] = -1;
          continue;
        }

        const avgH = (projHeight[edge.a]! + projHeight[edge.b]!) * 0.5;
        const sharpness = 1 - blur / 0.72;
        const score = sharpness * 0.65 + clamp((avgH + 0.16) * 1.35, 0, 1) * 0.55;

        if (score > 0.88) terrainEdgeBucket[i] = 3;
        else if (score > 0.6) terrainEdgeBucket[i] = 2;
        else if (score > 0.34) terrainEdgeBucket[i] = 1;
        else terrainEdgeBucket[i] = 0;
      }

      ctx.globalAlpha = 1;
      for (let bucket = 0; bucket < TERRAIN_EDGE_STYLES.length; bucket += 1) {
        const style = TERRAIN_EDGE_STYLES[bucket]!;
        ctx.strokeStyle = style.color;
        ctx.lineWidth = style.width * (mobile ? 0.9 : 1);
        ctx.beginPath();

        for (let i = 0; i < terrainEdges.length; i += 1) {
          if (terrainEdgeBucket[i] !== bucket) continue;
          const edge = terrainEdges[i]!;
          const x1 = projX[edge.a]!;
          const y1 = projY[edge.a]!;
          const x2 = projX[edge.b]!;
          const y2 = projY[edge.b]!;

          if ((x1 < -30 && x2 < -30) || (x1 > width + 30 && x2 > width + 30)) continue;
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
        }
        ctx.stroke();
      }
    }

    function drawTerrainVertices(time: number) {
      for (let i = 0; i < vertices.length; i += 1) {
        const sx = projX[i]!;
        const sy = projY[i]!;
        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;

        const vert = vertices[i]!;
        const z = projZ[i]!;
        const blur = projBlur[i]!;
        const h = projHeight[i]!;
        const scale = projScale[i]!;

        const age = time - vertexFiredAt[i]!;
        const flare = age >= 0 && age < FLARE_DURATION ? 1 - age / FLARE_DURATION : 0;
        const energy = flare * flare;
        const twinkle = 0.78 + 0.22 * Math.sin(time * 0.92 + vert.phase);

        if (blur > 0.45) {
          const isNear = z < FOCAL_Z;
          const bokehFactor = smoothstep(0.45, 1, blur);
          const radius =
            (isNear ? 3.2 + bokehFactor * (mobile ? 10 : 15.5) : 2 + bokehFactor * 5) *
            vert.sizeBias;

          const tone =
            vert.accent === 2
              ? TONE.magenta
              : vert.accent === 3
                ? TONE.violet
                : isNear
                  ? TONE.electric
                  : TONE.sky;

          const alpha =
            (isNear ? 0.13 + bokehFactor * 0.24 : 0.07 + (1 - bokehFactor) * 0.16) *
            twinkle;

          drawSprite(bokehSprites, tone, sx, sy, radius, alpha);
          continue;
        }

        const peakBoost = smoothstep(0.04, 0.5, h);
        const coreRadius = (0.5 + scale * 1.0 + peakBoost * 0.5) * vert.sizeBias + energy * 0.4;
        const haloRadius = coreRadius * (3.6 + peakBoost * 2.2) + energy * 4;

        const haloTone =
          vert.accent === 2 && peakBoost < 0.42
            ? TONE.magenta
            : peakBoost > 0.5 || energy > 0.35
              ? TONE.ice
              : TONE.electric;

        drawSprite(
          glowSprites,
          haloTone,
          sx,
          sy,
          haloRadius,
          (0.13 + peakBoost * 0.28 + energy * 0.42) * twinkle,
        );

        ctx.globalAlpha = Math.min(1, (0.45 + peakBoost * 0.46 + energy * 0.5) * twinkle);
        ctx.fillStyle =
          peakBoost > 0.46 || energy > 0.3
            ? "#F0FDFF"
            : vert.accent === 2 && peakBoost < 0.24
              ? "#F9A8D4"
              : "#7DD3FC";
        ctx.beginPath();
        ctx.arc(sx, sy, coreRadius, 0, TAU);
        ctx.fill();
      }
    }

    function drawTerrainPulses() {
      if (!cometSprite) return;

      for (let i = 0; i < terrainPulseCount; i += 1) {
        const pulse = terrainPulses[i]!;
        if (!pulse.active) continue;

        const x1 = projX[pulse.from]!;
        const y1 = projY[pulse.from]!;
        const x2 = projX[pulse.to]!;
        const y2 = projY[pulse.to]!;
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);
        if (length < 2) continue;

        const x = x1 + dx * pulse.progress;
        const y = y1 + dy * pulse.progress;
        const avgBlur = (projBlur[pulse.from]! + projBlur[pulse.to]!) * 0.5;
        const alpha = clamp(1 - avgBlur * 1.15, 0, 1) * 0.88;
        if (alpha <= 0.04) continue;

        const cos = (dx / length) * pixelRatio;
        const sin = (dy / length) * pixelRatio;
        const tail = Math.max(3, Math.min(pulse.tail, length * pulse.progress));

        drawSprite(glowSprites, TONE.electric, x, y, 3.8, alpha * 0.38);
        ctx.globalAlpha = alpha;
        ctx.setTransform(cos, sin, -sin, cos, x * pixelRatio, y * pixelRatio);
        ctx.drawImage(cometSprite, -tail, -0.95, tail, 1.9);
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        ctx.globalAlpha = Math.min(1, alpha * 1.15);
        ctx.fillStyle = "#ECFEFF";
        ctx.fillRect(x - 0.55, y - 0.55, 1.1, 1.1);
      }
    }

    /** Faint curved energy filaments firing upward from 3D peaks into Tier-2 sky hubs. */
    function drawUplinks() {
      for (let i = 0; i < uplinkCount; i += 1) {
        const uplink = uplinks[i]!;
        if (!uplink.active) continue;

        const sx = projX[uplink.vertex]!;
        const sy = projY[uplink.vertex]!;
        const tx = nodePosX[uplink.hub]!;
        const ty = nodePosY[uplink.hub]!;

        const p = uplink.progress;
        const weight = sideWeight(((sx + tx) * 0.5) / width);
        // Smooth envelope: gentle fade-in during ascent, soft dissipation after hub ignition.
        const conduitEnv =
          p < UPLINK_ASCENT_END
            ? smoothstep(0, 0.22, p)
            : 1 - smoothstep(UPLINK_ASCENT_END, 1, p);
        const conduitAlpha = conduitEnv * weight;
        if (conduitAlpha <= 0.004) continue;

        const mx = (sx + tx) * 0.5 + uplink.curveOffset;
        const my = (sy + ty) * 0.5;

        const beamGrad = ctx.createLinearGradient(sx, sy, tx, ty);
        beamGrad.addColorStop(0, "rgba(0, 229, 255, 0.04)");
        beamGrad.addColorStop(0.28, "rgba(0, 229, 255, 0.34)");
        beamGrad.addColorStop(0.74, "rgba(125, 211, 252, 0.38)");
        beamGrad.addColorStop(1, "rgba(224, 247, 255, 0.08)");

        // Soft ethereal aura pass (ultra-faint).
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 2.0;
        ctx.globalAlpha = conduitAlpha * 0.14;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.stroke();

        // Razor-thin neural filament core.
        ctx.lineWidth = 0.52;
        ctx.globalAlpha = conduitAlpha * 0.55;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.stroke();

        // Ascending electric packet along the quadratic Bezier curve.
        if (p < UPLINK_ASCENT_END && cometSprite) {
          const u = clamp(p / UPLINK_ASCENT_END, 0, 1);
          const inv = 1 - u;

          const bx = inv * inv * sx + 2 * inv * u * mx + u * u * tx;
          const by = inv * inv * sy + 2 * inv * u * my + u * u * ty;

          const tanX = 2 * inv * (mx - sx) + 2 * u * (tx - mx);
          const tanY = 2 * inv * (my - sy) + 2 * u * (ty - my);
          const tanLen = Math.sqrt(tanX * tanX + tanY * tanY);

          if (tanLen > 1) {
            const sparkEnv = Math.sin(u * Math.PI);
            const sparkAlpha = weight * (0.28 + sparkEnv * 0.62);
            const cos = (tanX / tanLen) * pixelRatio;
            const sin = (tanY / tanLen) * pixelRatio;
            const tail = Math.min(30, 8 + u * 24);

            drawSprite(glowSprites, TONE.electric, bx, by, 4.6, sparkAlpha * 0.44);
            ctx.globalAlpha = sparkAlpha;
            ctx.setTransform(cos, sin, -sin, cos, bx * pixelRatio, by * pixelRatio);
            ctx.drawImage(cometSprite, -tail, -1.05, tail, 2.1);
            ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

            ctx.globalAlpha = Math.min(1, sparkAlpha * 1.15);
            ctx.fillStyle = "#F0FDFF";
            ctx.beginPath();
            ctx.arc(bx, by, 0.85, 0, TAU);
            ctx.fill();
          }
        }
      }
    }

    function drawConstellationEdges() {
      if (!edgeGradient) return;

      for (let i = 0; i < constEdges.length; i += 1) {
        const edge = constEdges[i]!;
        const dx = nodePosX[edge.b]! - nodePosX[edge.a]!;
        const dy = nodePosY[edge.b]! - nodePosY[edge.a]!;
        const length = Math.sqrt(dx * dx + dy * dy);
        const ratio = length / maxConstEdgeLength;
        const distanceLevel = edge.bridge || ratio > 0.9 ? 2 : ratio > 0.56 ? 1 : 0;
        constEdgeBucket[i] = edge.tier * 3 + distanceLevel + (edge.bridge ? 9 : 0);
      }

      ctx.strokeStyle = edgeGradient;
      for (let bucket = 0; bucket < EDGE_BUCKET_COUNT; bucket += 1) {
        const bridge = bucket >= 9;
        const baseBucket = bucket % 9;
        const tier = Math.floor(baseBucket / 3);
        const distanceLevel = baseBucket % 3;
        const alpha = EDGE_ALPHA[tier]! * DISTANCE_ALPHA[distanceLevel]! * (bridge ? 0.42 : 1);

        ctx.lineWidth = EDGE_WIDTH[tier]! * (bridge ? 0.9 : 1);
        ctx.globalAlpha = alpha;
        ctx.beginPath();

        for (let i = 0; i < constEdges.length; i += 1) {
          if (constEdgeBucket[i] !== bucket) continue;
          const edge = constEdges[i]!;
          ctx.moveTo(nodePosX[edge.a]!, nodePosY[edge.a]!);
          ctx.lineTo(nodePosX[edge.b]!, nodePosY[edge.b]!);
        }
        ctx.stroke();
      }
    }

    function drawConstellationNodes(time: number) {
      ctx.strokeStyle = "#A5F3FC";
      ctx.lineWidth = 0.42;

      for (let i = 0; i < nodeCount; i += 1) {
        const node = nodes[i]!;
        const x = nodePosX[i]!;
        const y = nodePosY[i]!;
        const age = time - nodeFiredAt[i]!;
        const flare = age >= 0 && age < FLARE_DURATION ? 1 - age / FLARE_DURATION : 0;
        const energy = flare * flare;
        const weight = sideWeight(node.x);
        const twinkle = 0.82 + 0.18 * Math.sin(time * node.twinkleSpeed + node.phase);
        const base = node.tier === 0 ? 0.42 : node.tier === 1 ? 0.64 : 0.84;
        const haloRadius = node.tier === 2 ? 6.4 : node.tier === 1 ? 3.5 : 2.15;
        const haloAlpha = node.tier === 2 ? 0.19 : node.tier === 1 ? 0.11 : 0.055;

        drawSprite(
          glowSprites,
          node.tier === 2 ? TONE.electric : TONE.sky,
          x,
          y,
          haloRadius + energy * 2.6,
          weight * (haloAlpha * twinkle + energy * 0.28),
        );

        ctx.globalAlpha = Math.min(1, weight * (base * twinkle + energy * 0.68));
        ctx.fillStyle = node.tier === 2 || energy > 0.42 ? "#F0FDFF" : "#BAE6FD";
        ctx.beginPath();
        ctx.arc(x, y, node.radius + energy * 0.18, 0, TAU);
        ctx.fill();

        if (node.tier === 2) {
          const breathe = 0.72 + 0.28 * Math.sin(time * 0.88 + node.phase);
          const inner = 3.35 + energy * 1.2;
          const outer = inner + 2.2 + energy * 2.4;

          ctx.globalAlpha = weight * (0.13 * breathe + energy * 0.38);
          ctx.beginPath();
          ctx.arc(x, y, inner, 0, TAU);
          ctx.moveTo(x - outer, y);
          ctx.lineTo(x - inner, y);
          ctx.moveTo(x + inner, y);
          ctx.lineTo(x + outer, y);
          ctx.moveTo(x, y - outer);
          ctx.lineTo(x, y - inner);
          ctx.moveTo(x, y + inner);
          ctx.lineTo(x, y + outer);
          ctx.stroke();
        }

        if (age >= 0 && age < RIPPLE_DURATION) {
          const progress = age / RIPPLE_DURATION;
          const ease = 1 - progress;
          const rippleRadius = 1.7 + progress * (node.tier === 2 ? 12 : 8.5);
          ctx.globalAlpha = weight * ease * ease * 0.42;
          ctx.beginPath();
          ctx.arc(x, y, rippleRadius, 0, TAU);
          ctx.stroke();
        }
      }
    }

    function drawConstellationPulses() {
      if (!cometSprite) return;

      for (let i = 0; i < nodePulseCount; i += 1) {
        const pulse = nodePulses[i]!;
        if (!pulse.active) continue;

        const dx = nodePosX[pulse.to]! - nodePosX[pulse.from]!;
        const dy = nodePosY[pulse.to]! - nodePosY[pulse.from]!;
        const length = Math.sqrt(dx * dx + dy * dy);
        if (length < 1) continue;

        const x = nodePosX[pulse.from]! + dx * pulse.progress;
        const y = nodePosY[pulse.from]! + dy * pulse.progress;
        const alpha = sideWeight(x / width) * 0.9;
        const cos = (dx / length) * pixelRatio;
        const sin = (dy / length) * pixelRatio;
        const tail = Math.max(2, Math.min(pulse.tail, length * pulse.progress));

        drawSprite(glowSprites, TONE.electric, x, y, 3.4, alpha * 0.35);
        ctx.globalAlpha = alpha;
        ctx.setTransform(cos, sin, -sin, cos, x * pixelRatio, y * pixelRatio);
        ctx.drawImage(cometSprite, -tail, -0.95, tail, 1.9);
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        ctx.globalAlpha = Math.min(1, alpha * 1.15);
        ctx.fillStyle = "#ECFEFF";
        ctx.fillRect(x - 0.55, y - 0.55, 1.1, 1.1);
      }
    }

    function drawForegroundBokeh(time: number) {
      const longSide = Math.max(width, height);
      for (let i = 0; i < floatingBokeh.length; i += 1) {
        const orb = floatingBokeh[i]!;
        if (!orb.foreground) continue;
        const x = (orb.x + Math.sin(time * orb.speed + orb.phase) * orb.driftX) * width;
        const y = (orb.y + Math.cos(time * orb.speed * 0.78 + orb.phase) * orb.driftY) * height;
        const breathe = 0.8 + 0.2 * Math.sin(time * 0.4 + orb.phase);
        drawSprite(bokehSprites, orb.sprite, x, y, orb.radius * longSide, orb.alpha * breathe);
      }
    }

    function draw(time: number) {
      if (width <= 0 || height <= 0) return;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.fillStyle = bgGradient ?? "#040814";
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";
      drawAtmosphere(time);
      drawFarBlurredRidge(time);
      drawTerrainEdges();
      drawTerrainPulses();
      drawTerrainVertices(time);
      drawUplinks();
      drawConstellationEdges();
      drawConstellationNodes(time);
      drawConstellationPulses();
      drawForegroundBokeh(time);

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    function drawStill() {
      elapsed = STATIC_FRAME_TIME;
      projectTerrain(elapsed);
      updateConstellationPositions(elapsed);
      seedAllSignals(elapsed);
      draw(elapsed);
    }

    function applyLayout() {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextRatio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const nextMobile = window.innerWidth < MOBILE_BREAKPOINT;

      if (
        nextWidth === width &&
        nextHeight === height &&
        nextRatio === pixelRatio &&
        nextMobile === mobile
      ) {
        return;
      }

      const modeChanged = width === 0 || nextMobile !== mobile;
      width = nextWidth;
      height = nextHeight;
      pixelRatio = nextRatio;
      mobile = nextMobile;

      nodeCount = mobile ? MOBILE_NODE_COUNT : DESKTOP_NODE_COUNT;
      nodePulseCount = mobile ? MOBILE_NODE_PULSES : DESKTOP_NODE_PULSES;
      terrainPulseCount = mobile ? MOBILE_TERRAIN_PULSES : DESKTOP_TERRAIN_PULSES;
      uplinkCount = mobile ? MOBILE_UPLINKS : DESKTOP_UPLINKS;

      if (modeChanged) {
        const cols = mobile ? MOBILE_COLS : DESKTOP_COLS;
        const rows = mobile ? MOBILE_ROWS : DESKTOP_ROWS;
        const built = buildTerrain(cols, rows, mulberry32(0x1e9a4c));
        vertices = built.vertices;
        terrainEdges = built.edges;
        terrainAdjacency = built.adjacency;

        farDots = mobile ? desktopFarDots.slice(0, MOBILE_FAR_DOTS) : desktopFarDots;
        floatingBokeh = mobile ? desktopBokeh.slice(0, MOBILE_BOKEH) : desktopBokeh;

        const total = vertices.length;
        projX = new Float32Array(total);
        projY = new Float32Array(total);
        projZ = new Float32Array(total);
        projBlur = new Float32Array(total);
        projHeight = new Float32Array(total);
        projScale = new Float32Array(total);
        vertexFiredAt = new Float32Array(total);
        terrainEdgeBucket = new Int8Array(terrainEdges.length);

        focalCandidates = [];
        for (let i = 0; i < total; i += 1) {
          const v = vertices[i]!.v;
          if (v >= 0.24 && v <= 0.68) focalCandidates.push(i);
        }

        // Cache active Tier-2 constellation hubs for vertical uplink targeting.
        hubIndices = [];
        for (let i = 0; i < nodeCount; i += 1) {
          if (nodes[i]!.tier === 2) hubIndices.push(i);
        }
      }

      constEdges = buildConstellationEdges(nodes, nodeCount, width, height, mobile);
      constEdgeBucket = new Uint8Array(constEdges.length);
      constAdjacency = Array.from({ length: nodeCount }, () => []);
      for (let i = 0; i < constEdges.length; i += 1) {
        const edge = constEdges[i]!;
        constAdjacency[edge.a]!.push(i);
        constAdjacency[edge.b]!.push(i);
      }
      maxConstEdgeLength = Math.max(96, Math.min(width, height) * 0.32);

      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));

      // Gradients use CSS pixel coordinates since setTransform scales by pixelRatio.
      bgGradient = ctx.createLinearGradient(0, 0, 0, height);
      bgGradient.addColorStop(0, "#040814");
      bgGradient.addColorStop(0.52, "#060C1C");
      bgGradient.addColorStop(1, "#030712");

      edgeGradient = ctx.createLinearGradient(0, 0, width, 0);
      edgeGradient.addColorStop(0, "rgba(56, 189, 248, 0.012)");
      edgeGradient.addColorStop(0.3, "rgba(56, 189, 248, 0.04)");
      edgeGradient.addColorStop(0.56, "rgba(56, 189, 248, 0.13)");
      edgeGradient.addColorStop(0.78, "rgba(34, 211, 238, 0.26)");
      edgeGradient.addColorStop(1, "rgba(125, 211, 252, 0.35)");

      if (reducedMotion) {
        drawStill();
      } else {
        projectTerrain(elapsed);
        updateConstellationPositions(elapsed);
        seedAllSignals(elapsed);
        draw(elapsed);
      }
    }

    function shouldAnimate() {
      return !reducedMotion && visible && inView;
    }

    function tick(now: number) {
      if (!running) return;
      const delta = clamp((now - lastTime) / 1000, 0, 0.05);
      lastTime = now;
      elapsed += delta;

      projectTerrain(elapsed);
      updateConstellationPositions(elapsed);
      updateTerrainPulses(delta, elapsed);
      updateUplinks(delta, elapsed);
      updateConstellationPulses(delta, elapsed);
      draw(elapsed);

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (running || !shouldAnimate()) return;
      running = true;
      lastTime = window.performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (!running) return;
      running = false;
      window.cancelAnimationFrame(rafId);
    }

    function handleVisibilityChange() {
      visible = document.visibilityState === "visible";
      if (visible) start();
      else stop();
    }

    function handleMotionPreference() {
      reducedMotion = motionQuery.matches;
      if (reducedMotion) {
        stop();
        drawStill();
      } else {
        start();
      }
    }

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const latest = entries[entries.length - 1];
              inView = latest ? latest.isIntersecting : true;
              if (inView) start();
              else stop();
            },
            { threshold: 0.01 },
          )
        : null;

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => applyLayout())
        : null;

    applyLayout();
    intersectionObserver?.observe(container);
    resizeObserver?.observe(container);

    window.addEventListener("resize", applyLayout);
    window.addEventListener("orientationchange", applyLayout);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionPreference);

    start();

    return () => {
      stop();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", applyLayout);
      window.removeEventListener("orientationchange", applyLayout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionPreference);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("cosmic-hero-mask", className)}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="cosmic-hero-canvas"
      />
    </div>
  );
}
