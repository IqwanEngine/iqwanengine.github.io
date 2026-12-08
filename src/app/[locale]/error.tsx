'use client';

import { usePathname } from 'next/navigation';
import {
  Button,
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  TelemetryBadge,
} from '@/components/ui';

/**
 * Safe client error boundary (Portfolio v4 Step 8).
 * Never renders stack traces, internal module paths, or sensitive error payloads in the browser.
 */
export default function LocaleErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname() || '/en';
  const isMs = pathname.startsWith('/ms');

  return (
    <Section spacing="spacious">
      <Container size="narrow">
        <Panel>
          <PanelHeader
            title={
              isMs
                ? 'SEMPADAN RALAT // PEMULIHAN ANTARAMUKA'
                : 'ERROR BOUNDARY // INTERFACE RECOVERY'
            }
            meta={
              <TelemetryBadge variant="warning">
                {isMs ? 'RALAT TERKAWAL' : 'HANDLED ERROR'}
              </TelemetryBadge>
            }
          />
          <PanelBody className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {isMs
                  ? 'Komponen ini menghadapi gangguan sementara'
                  : 'This view encountered an unexpected error'}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {isMs
                  ? 'Butiran dalaman sistem telah disembunyikan untuk keselamatan. Sila cuba muat semula komponen atau kembali ke halaman utama.'
                  : 'Internal diagnostic details are withheld for safety. Retry rendering this section or return to the home view.'}
              </p>
            </div>

            {error.digest ? (
              <p className="font-mono text-xs text-[var(--text-muted)]">
                {isMs ? 'Rujukan Diagnostik:' : 'Diagnostic Digest:'}{' '}
                <span>{error.digest}</span>
              </p>
            ) : null}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="button" variant="primary" size="sm" onClick={reset}>
                {isMs ? 'CUBA SEMULA' : 'RETRY VIEW'}
              </Button>
              <LinkButton href={isMs ? '/ms' : '/en'} variant="secondary" size="sm">
                {isMs ? 'KEMBALI KE UTAMA' : 'RETURN HOME'}
              </LinkButton>
            </div>
          </PanelBody>
        </Panel>
      </Container>
    </Section>
  );
}
