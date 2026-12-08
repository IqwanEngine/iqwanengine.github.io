import {
  Container,
  LinkButton,
  Panel,
  PanelBody,
  PanelHeader,
  Section,
  TelemetryBadge,
} from '@/components/ui';
import { getMessages } from '@/data/messages';
import { DEFAULT_LOCALE } from '@/lib/i18n';

export default function LocaleNotFound() {
  const messages = getMessages(DEFAULT_LOCALE);
  const copy = messages.shellPages.notFound;

  return (
    <Section spacing="compact">
      <Container size="narrow">
        <Panel>
          <PanelHeader
            title={copy.headerTitle}
            meta={<TelemetryBadge variant="warning">{copy.badge}</TelemetryBadge>}
          />
          <PanelBody className="space-y-4">
            <div className="space-y-2">
              <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {copy.title}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {copy.description}
              </p>
            </div>
            <div>
              <LinkButton href={`/${DEFAULT_LOCALE}`} variant="secondary">
                {copy.returnHomeCta}
              </LinkButton>
            </div>
          </PanelBody>
        </Panel>
      </Container>
    </Section>
  );
}
