// ==========================================
// Engineered by IqwanEngine (I.E)
// File: src/components/visuals/NeuralBackdrop.tsx
// Purpose: Pure inline SVG neural mesh backdrop
// ==========================================
import { cn } from "@/lib/cn";

export interface NeuralBackdropProps {
  className?: string;
}

type Point = readonly [x: number, y: number];
type Edge = readonly [x1: number, y1: number, x2: number, y2: number];
type Tone = "gold" | "cyan";

const DEEP_EDGES: readonly Edge[] = [
  [1091, 215, 1165, 306], [795, 479, 845, 366], [751, 296, 845, 366], [1331, 567, 1343, 479],
  [653, 410, 751, 296], [283, 889, 444, 737], [1331, 567, 1433, 923], [1165, 306, 1481, 148],
  [146, 68, 216, 97], [216, 97, 303, 145], [-24, 625, -2, 279], [339, 601, 475, 482],
  [-2, 279, 146, 68], [795, 479, 945, 869], [339, 601, 444, 737], [871, -14, 954, 162],
  [954, 162, 1091, 215], [1165, 306, 1343, 479], [653, 410, 795, 479], [1165, 306, 1331, 567],
  [283, 889, 339, 601], [1343, 479, 1481, 148], [146, 68, 303, 145], [-24, 625, 339, 601],
  [475, 482, 653, 410], [-2, 279, 216, 97], [871, -14, 1091, 215],
];

const GOLD_EDGES: readonly Edge[] = [
  [337, 660, 384, 718], [327, 863, 338, 928], [1200, 147, 1273, 146], [141, 143, 170, 224],
  [64, 6, 153, -3], [1078, 796, 1136, 774], [1343, 794, 1379, 671], [912, 326, 956, 534],
  [956, 534, 989, 640], [301, 350, 573, 225], [1379, 671, 1463, 691], [981, 719, 989, 640],
  [170, 224, 239, 191], [408, 616, 561, 681], [795, 728, 981, 719], [239, 191, 301, 350],
  [337, 660, 408, 616], [1052, 113, 1200, 147], [1069, 719, 1123, 602], [73, 887, 327, 863],
  [1069, 719, 1078, 796], [1187, 16, 1200, 147], [1273, 146, 1285, 243], [384, 718, 408, 616],
  [327, 863, 384, 718], [141, 143, 239, 191], [64, 6, 141, 143], [1343, 794, 1463, 691],
  [912, 326, 1052, 113], [1200, 147, 1285, 243], [956, 534, 1123, 602], [239, 191, 573, 225],
  [981, 719, 1069, 719], [384, 718, 561, 681], [141, 143, 153, -3], [795, 728, 989, 640],
  [170, 224, 301, 350], [1052, 113, 1187, 16], [1069, 719, 1136, 774], [989, 640, 1123, 602],
  [73, 887, 338, 928], [338, 928, 384, 718], [1187, 16, 1273, 146], [327, 863, 337, 660],
  [64, 6, 170, 224], [981, 719, 1078, 796], [1136, 774, 1343, 794], [912, 326, 989, 640],
  [956, 534, 981, 719], [573, 225, 912, 326],
];

const CYAN_EDGES: readonly Edge[] = [
  [762, 867, 820, 831], [955, 237, 1042, 176], [395, 288, 437, 235], [820, 831, 887, 751],
  [1043, 377, 1077, 315], [53, 678, 84, 476], [221, 13, 332, 227], [950, 922, 1060, 881],
  [634, 700, 717, 677], [634, 700, 683, 783], [564, 529, 634, 700], [332, 227, 395, 288],
  [437, 235, 524, 333], [683, 783, 762, 867], [1042, 176, 1077, 315], [332, 227, 437, 235],
  [762, 867, 887, 751], [955, 237, 1043, 377], [221, 13, 437, 235], [820, 831, 950, 922],
  [683, 783, 717, 677], [84, 476, 332, 227], [955, 237, 1077, 315], [524, 333, 564, 529],
  [887, 751, 1060, 881], [395, 288, 524, 333], [1042, 176, 1043, 377], [887, 751, 950, 922],
  [221, 13, 395, 288], [84, 476, 395, 288], [564, 529, 717, 677],
];

/** Each bridge runs from a gold node to a cyan node. */
const BRIDGE_EDGES: readonly Edge[] = [
  [384, 718, 634, 700], [327, 863, 53, 678], [1273, 146, 1042, 176], [141, 143, 221, 13],
  [64, 6, 221, 13], [1078, 796, 1060, 881], [795, 728, 762, 867], [1052, 113, 1042, 176],
  [573, 225, 437, 235], [795, 728, 887, 751], [1078, 796, 887, 751], [141, 143, 437, 235],
];

const MICRO_NODES: readonly Point[] = [
  [1165, 306], [795, 479], [845, 366], [1331, 567], [653, 410], [283, 889], [1433, 923],
  [1481, 148], [146, 68], [303, 145], [-24, 625], [475, 482], [-2, 279], [945, 869],
  [751, 296], [1091, 215], [444, 737], [871, -14], [1343, 479], [339, 601], [216, 97],
  [954, 162],
];

const GOLD_NODES: readonly Point[] = [
  [1343, 794], [912, 326], [1200, 147], [956, 534], [337, 660], [573, 225], [1379, 671],
  [981, 719], [239, 191], [561, 681], [153, -3], [795, 728], [301, 350], [408, 616],
  [1052, 113], [1136, 774], [1123, 602], [73, 887], [989, 640], [1069, 719], [170, 224],
  [1463, 691], [338, 928], [1187, 16], [1285, 243],
];

const CYAN_NODES: readonly Point[] = [
  [1043, 377], [53, 678], [221, 13], [395, 288], [950, 922], [634, 700], [683, 783],
  [84, 476], [955, 237], [1077, 315], [564, 529], [332, 227], [1060, 881], [820, 831],
  [524, 333], [717, 677],
];

const GOLD_HUBS: readonly Point[] = [
  [384, 718], [327, 863], [1273, 146], [141, 143], [64, 6], [1078, 796],
];

const CYAN_HUBS: readonly Point[] = [
  [762, 867], [1042, 176], [437, 235], [887, 751],
];

const DELAY_COUNT = 11;

/** A stride of 4 scatters neighbouring items across all the delay stops. */
function delayClass(index: number): string {
  const stop = (index * 4) % DELAY_COUNT;
  return stop === 0 ? "" : `neural-delay-${stop}`;
}

function edgePath([x1, y1, x2, y2]: Edge): string {
  return `M ${x1} ${y1} L ${x2} ${y2}`;
}

function renderEdges(edges: readonly Edge[], className: string, key: string) {
  return edges.map((edge, index) => (
    <path key={`${key}-${index}`} d={edgePath(edge)} className={className} />
  ));
}

/** Two of every three edges carry a signal. */
function renderSignals(edges: readonly Edge[], tone: Tone, offset: number) {
  return edges
    .filter((_, index) => index % 3 !== 2)
    .map((edge, index) => (
      <path
        key={`${tone}-signal-${offset}-${index}`}
        d={edgePath(edge)}
        pathLength={100}
        className={cn(
          "neural-signal",
          `neural-signal-${tone}`,
          delayClass(index + offset),
        )}
      />
    ));
}

function renderNodes(nodes: readonly Point[], tone: Tone, r: number) {
  return nodes.map(([cx, cy], index) => (
    <circle
      key={`${tone}-node-${index}`}
      cx={cx}
      cy={cy}
      // Deterministic size variation: r - 0.2, r, r + 0.2
      r={(r * 10 + ((index % 3) - 1) * 2) / 10}
      className={cn("neural-node", `neural-node-${tone}`, delayClass(index))}
    />
  ));
}

function renderHubs(hubs: readonly Point[], tone: Tone, offset: number) {
  return hubs.map(([cx, cy], index) => {
    const delay = delayClass(index + offset);
    return (
      <g key={`${tone}-hub-${index}`}>
        <circle
          cx={cx}
          cy={cy}
          r={index % 2 === 0 ? 6.5 : 5.2}
          className={cn("neural-hub-ring", `neural-hub-ring-${tone}`, delay)}
        />
        <circle
          cx={cx}
          cy={cy}
          r={index % 2 === 0 ? 2.2 : 1.8}
          className={cn("neural-node", `neural-node-${tone}`, delay)}
        />
      </g>
    );
  });
}

/**
 * Pure inline SVG neural mesh with CSS-driven pulses.
 * No canvas, no runtime <style> injection; safe under nonce CSP.
 * Motion is disabled under `prefers-reduced-motion: reduce`.
 */
export function NeuralBackdrop({ className }: NeuralBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none overflow-hidden",
        className,
      )}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        focusable="false"
        role="presentation"
      >
        <g>
          {renderEdges(DEEP_EDGES, "neural-edge neural-edge-deep", "deep")}
          {renderEdges(GOLD_EDGES, "neural-edge neural-edge-gold", "gold")}
          {renderEdges(CYAN_EDGES, "neural-edge neural-edge-cyan", "cyan")}
          {renderEdges(BRIDGE_EDGES, "neural-edge neural-edge-bridge", "bridge")}
        </g>

        <g>
          {renderSignals(GOLD_EDGES, "gold", 0)}
          {renderSignals(CYAN_EDGES, "cyan", 3)}
          {renderSignals(BRIDGE_EDGES, "cyan", 7)}
        </g>

        <g opacity={0.45}>{renderNodes(MICRO_NODES, "cyan", 0.95)}</g>
        <g>
          {renderNodes(GOLD_NODES, "gold", 1.4)}
          {renderNodes(CYAN_NODES, "cyan", 1.4)}
          {renderHubs(GOLD_HUBS, "gold", 0)}
          {renderHubs(CYAN_HUBS, "cyan", 5)}
        </g>
      </svg>
    </div>
  );
}
