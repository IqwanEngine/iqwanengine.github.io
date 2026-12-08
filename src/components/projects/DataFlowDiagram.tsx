import { TelemetryBadge } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { CaseStudyDiagram, DiagramNodeTone } from "@/types/project";

export interface DataFlowDiagramProps {
  diagram: CaseStudyDiagram;
}

const nodeToneStyles: Record<
  DiagramNodeTone,
  { card: string; bar: string; dot: string }
> = {
  default: {
    card: "border-[var(--border-active)] bg-[var(--bg-surface)]/95 hover:border-[var(--accent-gold)]/40",
    bar: "bg-[var(--border-active)]",
    dot: "bg-[var(--text-muted)]",
  },
  gold: {
    card: "border-[rgb(212_175_55_/_45%)] bg-[var(--accent-gold-dim)] hover:border-[var(--accent-gold)]/70",
    bar: "bg-[var(--accent-gold)]",
    dot: "bg-[var(--accent-gold)]",
  },
  warning: {
    card: "border-[rgb(245_158_11_/_45%)] bg-[var(--status-warning-dim)] hover:border-[var(--status-warning)]/70",
    bar: "bg-[var(--status-warning)]",
    dot: "bg-[var(--status-warning)]",
  },
  operational: {
    card: "border-[rgb(16_185_129_/_45%)] bg-[var(--status-operational-dim)] hover:border-[var(--status-operational)]/70",
    bar: "bg-[var(--status-operational)]",
    dot: "bg-[var(--status-operational)]",
  },
};

export function DataFlowDiagram({ diagram }: DataFlowDiagramProps) {
  return (
    <figure className="relative flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.65)]">
      {/* Top Specular Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
      />

      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-4 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-gold)]"
          />
          {diagram.label}
        </span>
        <TelemetryBadge variant={diagram.badgeVariant}>
          {diagram.label}
        </TelemetryBadge>
      </div>

      {/* Blueprint Flow Stage */}
      <div className="flex-1 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:16px_16px] p-4 sm:p-6">
        <ol aria-label={diagram.label} className="flex flex-col items-stretch">
          {diagram.steps.map((step, stepIndex) => {
            const isBranch = step.nodes.length > 1;
            const stepNumber = String(stepIndex + 1).padStart(2, "0");

            return (
              <li key={step.id} className="flex flex-col items-center">
                <div
                  className={cn(
                    "grid w-full gap-3",
                    isBranch
                      ? step.nodes.length === 2
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-3"
                      : "grid-cols-1",
                  )}
                >
                  {step.nodes.map((node, nodeIndex) => {
                    const tone = node.tone ?? "default";
                    const styles = nodeToneStyles[tone];

                    return (
                      <div
                        key={node.id}
                        className={cn(
                          "relative flex flex-col gap-1.5 overflow-hidden rounded-[var(--radius-sm)] border px-4 py-3 text-left shadow-[0_8px_20px_-14px_rgba(0,0,0,0.7)] transition-colors duration-150",
                          styles.card,
                        )}
                      >
                        {/* Tone Accent Bar */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-y-0 left-0 w-0.5",
                            styles.bar,
                          )}
                        />

                        <div className="flex items-start justify-between gap-3 pl-1">
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 shrink-0 rounded-full",
                                styles.dot,
                              )}
                            />
                            <p className="font-mono text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                              {node.label}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-[10px] tracking-wider text-[var(--text-muted)]"
                          >
                            {isBranch
                              ? `${stepNumber}.${nodeIndex + 1}`
                              : stepNumber}
                          </span>
                        </div>

                        {node.sublabel ? (
                          <p className="pl-4.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {node.sublabel}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {/* Vertical Flow Connector */}
                {stepIndex < diagram.steps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1"
                  >
                    <span className="h-1.5 w-1.5 rounded-full border border-[var(--border-active)] bg-[var(--bg-obsidian)]" />
                    <span className="h-3 w-px bg-[var(--border-active)]" />
                    {step.connectorLabel ? (
                      <>
                        <span className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--accent-gold)] uppercase shadow-sm">
                          {step.connectorLabel}
                        </span>
                        <span className="h-3 w-px bg-[var(--border-active)]" />
                      </>
                    ) : null}
                    <svg
                      viewBox="0 0 12 8"
                      className="-mt-0.5 h-2 w-3 text-[var(--accent-gold)]"
                      fill="none"
                    >
                      <path
                        d="M1.5 1.5L6 6L10.5 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Technical Caption Footer */}
      <figcaption className="relative border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--accent-gold)]/75"
          />
          <span>{diagram.caption}</span>
        </div>
      </figcaption>
    </figure>
  );
}
