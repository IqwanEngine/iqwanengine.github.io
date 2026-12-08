import {
  Container,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  SectionHeader,
  TelemetryBadge,
} from "@/components/ui";
import type { Messages } from "@/data/messages";

export interface SystemTopologyProps {
  messages: Messages["homePage"]["topology"];
}

const COLUMN_X = [60, 340, 620] as const;
const COLUMN_CENTER_X = [180, 460, 740] as const;

export function SystemTopology({ messages }: SystemTopologyProps) {
  return (
    <Section
      id="systems"
      spacing="default"
      className="relative isolate overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-obsidian)]"
    >
      {/* Ambient Telemetry Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[24rem] w-[48rem] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.09)_0%,transparent_70%)] blur-3xl" />
      </div>

      <Container>
        <SectionHeader
          eyebrow={messages.eyebrow}
          title={messages.title}
          description={messages.description}
        />

        <div className="relative shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
          <Panel>
            <PanelHeader
              title={messages.layerNode}
              meta={
                <TelemetryBadge variant="gold">{messages.badge}</TelemetryBadge>
              }
            />
            <PanelBody className="relative space-y-6 overflow-hidden p-5 sm:p-7">
              {/* Top Specular Hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/35 to-transparent"
              />

              {/* Telemetry Disclaimer Callout */}
              <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-4 py-3">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent-gold)] opacity-75"
                />
                <div className="flex items-start gap-3 pl-1">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
                  />
                  <p className="font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
                    {messages.disclaimer}
                  </p>
                </div>
              </div>

              <figure className="space-y-5">
                {/* Desktop / Tablet accessible SVG diagram */}
                <div className="relative hidden overflow-x-auto rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 shadow-inner md:block lg:p-6">
                  {/* Subtle Corner Brackets */}

                  <svg
                    viewBox="0 0 920 470"
                    role="img"
                    aria-labelledby="topology-svg-title topology-svg-desc"
                    className="mx-auto h-auto w-full max-w-4xl"
                  >
                    <title id="topology-svg-title">{messages.svgTitle}</title>
                    <desc id="topology-svg-desc">
                      {messages.svgDescription}
                    </desc>

                    <defs>
                      {/* Architectural Blueprint Dot Grid */}
                      <pattern
                        id="topology-grid"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle
                          cx="10"
                          cy="10"
                          r="0.75"
                          fill="var(--border-active)"
                          fillOpacity="0.4"
                        />
                      </pattern>

                      {/* Gold Surface Sheen */}
                      <linearGradient
                        id="topology-gold-fill"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--accent-gold)"
                          stopOpacity="0.14"
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--bg-elevated)"
                          stopOpacity="0.95"
                        />
                      </linearGradient>

                      {/* Subtle Column Header Gradient */}
                      <linearGradient
                        id="topology-col-header"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="var(--bg-elevated)"
                          stopOpacity="1"
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--bg-surface)"
                          stopOpacity="0.85"
                        />
                      </linearGradient>

                      {/* Soft Gold Glow */}
                      <filter
                        id="topology-gold-glow"
                        x="-10%"
                        y="-25%"
                        width="120%"
                        height="150%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="0"
                          stdDeviation="4"
                          floodColor="var(--accent-gold)"
                          floodOpacity="0.22"
                        />
                      </filter>
                    </defs>

                    {/* Background Blueprint Pattern */}
                    <rect
                      x="0"
                      y="0"
                      width="920"
                      height="470"
                      rx="6"
                      fill="url(#topology-grid)"
                    />

                    {/* === ROUTING BUS LINES === */}
                    {/* Root -> Systems Engineering Layer */}
                    <line
                      x1="460"
                      y1="52"
                      x2="460"
                      y2="76"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />

                    {/* Systems Engineering Layer -> Rounded Top Bus */}
                    <line
                      x1="460"
                      y1="114"
                      x2="460"
                      y2="156"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 460 135 H 190 Q 180 135 180 145 V 156"
                      fill="none"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 460 135 H 730 Q 740 135 740 145 V 156"
                      fill="none"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />

                    {/* 3 Domain Columns -> Rounded Bottom Bus */}
                    <line
                      x1="460"
                      y1="364"
                      x2="460"
                      y2="386"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 180 364 V 376 Q 180 386 190 386 H 460"
                      fill="none"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M 740 364 V 376 Q 740 386 730 386 H 460"
                      fill="none"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />

                    {/* Bottom Bus -> Foundation Node */}
                    <line
                      x1="460"
                      y1="386"
                      x2="460"
                      y2="408"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />

                    {/* Bus Junction Nodes */}
                    <circle
                      cx="460"
                      cy="135"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="460"
                      cy="386"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />

                    {/* === ROOT NODE === */}
                    <g filter="url(#topology-gold-glow)">
                      <rect
                        x="310"
                        y="12"
                        width="300"
                        height="40"
                        rx="6"
                        fill="var(--bg-elevated)"
                      />
                      <rect
                        x="310"
                        y="12"
                        width="300"
                        height="40"
                        rx="6"
                        fill="url(#topology-gold-fill)"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="328"
                        cy="32"
                        r="2.5"
                        fill="var(--accent-gold)"
                      />
                      <circle
                        cx="592"
                        cy="32"
                        r="2.5"
                        fill="var(--accent-gold)"
                      />
                      <text
                        x="460"
                        y="37"
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="var(--font-mono), monospace"
                        letterSpacing="1.6"
                      >
                        {messages.rootNode}
                      </text>
                    </g>

                    {/* === SYSTEMS ENGINEERING LAYER NODE === */}
                    <g>
                      <rect
                        x="276"
                        y="76"
                        width="368"
                        height="38"
                        rx="6"
                        fill="var(--bg-obsidian)"
                        stroke="var(--border-active)"
                        strokeWidth="1.25"
                      />
                      <line
                        x1="316"
                        y1="76.75"
                        x2="604"
                        y2="76.75"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.25"
                        strokeOpacity="0.65"
                      />
                      <text
                        x="460"
                        y="100"
                        textAnchor="middle"
                        fill="var(--accent-gold)"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-mono), monospace"
                        letterSpacing="1.5"
                      >
                        {messages.layerNode}
                      </text>
                    </g>

                    {/* === 3 DOMAIN COLUMNS === */}
                    {messages.groups.map((group, idx) => {
                      const x = COLUMN_X[idx] ?? 60;
                      const cx = COLUMN_CENTER_X[idx] ?? 180;
                      return (
                        <g key={group.id}>
                          {/* Column Card Shell */}
                          <rect
                            x={x}
                            y="156"
                            width="240"
                            height="208"
                            rx="6"
                            fill="var(--bg-obsidian)"
                            stroke="var(--border-active)"
                            strokeWidth="1.25"
                          />

                          {/* Rounded-Top Header Strip */}
                          <path
                            d={`M ${x + 6} 156 H ${x + 234} Q ${x + 240} 156 ${x + 240} 162 V 194 H ${x} V 162 Q ${x} 156 ${x + 6} 156 Z`}
                            fill="url(#topology-col-header)"
                          />
                          <line
                            x1={x}
                            y1="194"
                            x2={x + 240}
                            y2="194"
                            stroke="var(--border-active)"
                            strokeWidth="1"
                          />
                          {/* Gold Precision Accent Bar */}
                          <rect
                            x={cx - 22}
                            y="156"
                            width="44"
                            height="2"
                            rx="1"
                            fill="var(--accent-gold)"
                          />

                          <text
                            x={cx}
                            y="179"
                            textAnchor="middle"
                            fill="var(--accent-gold)"
                            fontSize="11"
                            fontWeight="600"
                            fontFamily="var(--font-mono), monospace"
                            letterSpacing="1.2"
                          >
                            {group.title}
                          </text>

                          {/* Domain Nodes */}
                          {group.nodes.map((node, nodeIdx) => {
                            const nodeY = 208 + nodeIdx * 36;
                            return (
                              <g key={node}>
                                <rect
                                  x={x + 14}
                                  y={nodeY}
                                  width="212"
                                  height="28"
                                  rx="4"
                                  fill="var(--bg-surface)"
                                  stroke="var(--border-hairline)"
                                  strokeWidth="1"
                                />
                                <rect
                                  x={x + 14}
                                  y={nodeY + 7}
                                  width="2.5"
                                  height="14"
                                  rx="1.25"
                                  fill="var(--accent-gold)"
                                  fillOpacity="0.6"
                                />
                                <text
                                  x={cx + 2}
                                  y={nodeY + 18}
                                  textAnchor="middle"
                                  fill="var(--text-primary)"
                                  fontSize="11.5"
                                  fontFamily="var(--font-mono), monospace"
                                >
                                  {node}
                                </text>
                              </g>
                            );
                          })}

                          {/* Top & Bottom Terminal Pins */}
                          <circle
                            cx={cx}
                            cy="156"
                            r="3"
                            fill="var(--bg-obsidian)"
                            stroke="var(--border-active)"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx={cx}
                            cy="364"
                            r="3"
                            fill="var(--bg-obsidian)"
                            stroke="var(--border-active)"
                            strokeWidth="1.5"
                          />
                        </g>
                      );
                    })}

                    {/* === FOUNDATION NODE === */}
                    <g filter="url(#topology-gold-glow)">
                      <rect
                        x="240"
                        y="408"
                        width="440"
                        height="44"
                        rx="6"
                        fill="var(--bg-elevated)"
                      />
                      <rect
                        x="240"
                        y="408"
                        width="440"
                        height="44"
                        rx="6"
                        fill="url(#topology-gold-fill)"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="258"
                        cy="430"
                        r="2.5"
                        fill="var(--accent-gold)"
                      />
                      <circle
                        cx="662"
                        cy="430"
                        r="2.5"
                        fill="var(--accent-gold)"
                      />
                      <text
                        x="460"
                        y="435"
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-mono), monospace"
                        letterSpacing="1.5"
                      >
                        {messages.foundationNode}
                      </text>
                    </g>

                    {/* Primary Vertical Spine Pins */}
                    <circle
                      cx="460"
                      cy="52"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="460"
                      cy="76"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="460"
                      cy="114"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--border-active)"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="460"
                      cy="408"
                      r="3"
                      fill="var(--bg-obsidian)"
                      stroke="var(--accent-gold)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                {/* Mobile stacked representation with topology flow connectors */}
                <div className="flex flex-col items-center md:hidden">
                  {/* Root Node */}
                  <div className="relative w-full overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)] bg-[var(--bg-elevated)] px-4 py-3 text-center shadow-[0_0_24px_-8px_rgba(212,175,55,0.35)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
                    />
                    <span className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)]">
                      {messages.rootNode}
                    </span>
                  </div>

                  {/* Connector */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-0.5"
                  >
                    <span className="h-4 w-px bg-[var(--accent-gold)]" />
                    <span className="h-1.5 w-1.5 rounded-full border border-[var(--accent-gold)] bg-[var(--bg-obsidian)]" />
                  </div>

                  {/* Systems Engineering Layer */}
                  <div className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] px-3.5 py-2.5 text-center font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)]">
                    {messages.layerNode}
                  </div>

                  {/* Connector */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-0.5"
                  >
                    <span className="h-4 w-px bg-[var(--border-active)]" />
                    <span className="h-1.5 w-1.5 rounded-full border border-[var(--border-active)] bg-[var(--bg-obsidian)]" />
                  </div>

                  {/* Domain Groups */}
                  <div className="grid w-full gap-3">
                    {messages.groups.map((group) => (
                      <div
                        key={group.id}
                        className="overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)]"
                      >
                        <div className="relative border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2">
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 mx-auto h-0.5 w-10 bg-[var(--accent-gold)]"
                          />
                          <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)]">
                            {group.title}
                          </h3>
                        </div>
                        <ul className="grid grid-cols-1 gap-1.5 p-3">
                          {group.nodes.map((node) => (
                            <li
                              key={node}
                              className="flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-xs text-[var(--text-primary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="h-3 w-0.5 shrink-0 rounded-full bg-[var(--accent-gold)]/70"
                              />
                              <span>{node}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Connector */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-0.5"
                  >
                    <span className="h-1.5 w-1.5 rounded-full border border-[var(--accent-gold)] bg-[var(--bg-obsidian)]" />
                    <span className="h-4 w-px bg-[var(--accent-gold)]" />
                  </div>

                  {/* Foundation Node */}
                  <div className="relative w-full overflow-hidden rounded-[var(--radius-sm)] border border-[var(--accent-gold)] bg-[var(--bg-elevated)] px-4 py-3 text-center shadow-[0_0_24px_-8px_rgba(212,175,55,0.35)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
                    />
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)]">
                      {messages.foundationNode}
                    </span>
                  </div>
                </div>

                {/* Explicit accessible text alternative for screen readers & keyboard users */}
                <figcaption className="border-t border-[var(--border-hairline)] pt-4">
                  <details className="group text-xs text-[var(--text-secondary)]">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] px-3 py-2 font-mono text-xs text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)]/50 hover:text-[var(--accent-gold-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] [&::-webkit-details-marker]:hidden">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90"
                        fill="none"
                      >
                        <path
                          d="M6 4L10 8L6 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{messages.textAlternativeSummary}</span>
                    </summary>

                    <div className="mt-3 space-y-4 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-4 sm:p-5">
                      <p className="inline-flex flex-wrap items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]">
                        <span>{messages.rootNode}</span>
                        <span className="text-[var(--accent-gold)]">→</span>
                        <span className="text-[var(--accent-gold)]">
                          {messages.layerNode}
                        </span>
                      </p>

                      <ul className="grid gap-3 sm:grid-cols-3">
                        {messages.groups.map((group) => (
                          <li
                            key={group.id}
                            className="space-y-2 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 p-3"
                          >
                            <span className="block border-b border-[var(--border-hairline)] pb-1.5 font-mono text-[11px] font-semibold tracking-wide text-[var(--accent-gold)]">
                              {group.title}
                            </span>
                            <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                              {group.nodes.map((node) => (
                                <li
                                  key={node}
                                  className="flex items-start gap-2"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]/70"
                                  />
                                  <span>{node}</span>
                                </li>
                              ))}
                            </ul>
                          </li>
                        ))}
                      </ul>

                      <p className="border-t border-[var(--border-hairline)] pt-3 font-mono text-xs font-medium text-[var(--text-primary)]">
                        {messages.foundationNode}
                      </p>
                    </div>
                  </details>
                </figcaption>
              </figure>
            </PanelBody>
          </Panel>
        </div>
      </Container>
    </Section>
  );
}
