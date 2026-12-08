'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import type { Messages } from '@/data/messages';
import type { SupportedLocale } from '@/types/project';
import { ResumeRequestModal } from './ResumeRequestModal';

export interface ContactBriefLauncherProps {
  locale: SupportedLocale;
  ctaLabel: string;
  modalMessages: Messages['executiveBriefModal'];
}

export function ContactBriefLauncher({
  locale,
  ctaLabel,
  modalMessages,
}: ContactBriefLauncherProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="primary"
        size="md"
        onClick={() => setOpen(true)}
      >
        {ctaLabel}
      </Button>
      <ResumeRequestModal
        open={open}
        onClose={() => setOpen(false)}
        messages={modalMessages}
        locale={locale}
      />
    </>
  );
}
