import { Container } from "@/components/ui";
import type { Messages } from "@/data/messages";

export interface TelemetryBarProps {
  messages: Messages["telemetry"];
}

export function TelemetryBar({ messages }: TelemetryBarProps) {
  return (
    <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 py-2 font-mono text-[11px] tracking-wide text-[var(--text-secondary)] tabular-nums">
          <div className="flex items-center gap-2 text-[var(--text-primary)]">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--status-operational)]"
            />
            <span>{messages.statusLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--text-muted)]">
            <span>{messages.regionLabel}</span>
            <span aria-hidden="true" className="text-[var(--border-active)]">
              /
            </span>
            <span>{messages.buildLabel}</span>
            <span aria-hidden="true" className="text-[var(--border-active)]">
              /
            </span>
            <span>{messages.modeLabel}</span>
          </div>
        </div>
      </Container>
    </div>
  );
}
