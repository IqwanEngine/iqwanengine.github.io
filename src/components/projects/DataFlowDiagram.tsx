import { TelemetryBadge } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { CaseStudyDiagram, DiagramNodeTone } from '@/types/project';

export interface DataFlowDiagramProps {
  diagram: CaseStudyDiagram;
}

const nodeToneClasses: Record<DiagramNodeTone, string> = {
  default:
    'border-[var(--border-active)] bg-[var(--bg-surface)] text-[var(--text-primary)]',
  gold:
    'border-[rgb(212_175_55_/_45%)] bg-[var(--accent-gold-dim)] text-[var(--text-primary)]',
  warning:
    'border-[rgb(245_158_11_/_45%)] bg-[var(--status-warning-dim)] text-[var(--text-primary)]',
  operational:
    'border-[rgb(16_185_129_/_45%)] bg-[var(--status-operational-dim)] text-[var(--text-primary)]',
};

export function DataFlowDiagram({ diagram }: DataFlowDiagramProps) {
  return (
    <figure className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--text-secondary)] uppercase">
          {diagram.label}
        </span>
        <TelemetryBadge variant={diagram.badgeVariant}>
          {diagram.label}
        </TelemetryBadge>
      </div>

      <div className="p-4 sm:p-5">
        <ol
          aria-label={diagram.label}
          className="flex flex-col items-stretch gap-2"
        >
          {diagram.steps.map((step, stepIndex) => {
            const isBranch = step.nodes.length > 1;
            return (
              <li key={step.id} className="flex flex-col items-center">
                <div
                  className={cn(
                    'grid w-full gap-3',
                    isBranch
                      ? step.nodes.length === 2
                        ? 'sm:grid-cols-2'
                        : 'sm:grid-cols-3'
                      : 'grid-cols-1',
                  )}
                >
                  {step.nodes.map((node) => {
                    const tone = node.tone ?? 'default';
                    return (
                      <div
                        key={node.id}
                        className={cn(
                          'rounded-[var(--radius-sm)] border px-3.5 py-2.5 text-left',
                          nodeToneClasses[tone],
                        )}
                      >
                        <p className="font-mono text-xs font-semibold tracking-wide text-[var(--text-primary)]">
                          {node.label}
                        </p>
                        {node.sublabel ? (
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {node.sublabel}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                {stepIndex < diagram.steps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1.5"
                  >
                    <span className="h-3 w-px bg-[var(--border-active)]" />
                    {step.connectorLabel ? (
                      <span className="my-0.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                        {step.connectorLabel}
                      </span>
                    ) : null}
                    <span className="h-3 w-px bg-[var(--border-active)]" />
                    <span className="font-mono text-[10px] leading-none text-[var(--accent-gold)]">
                      ▼
                    </span>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
