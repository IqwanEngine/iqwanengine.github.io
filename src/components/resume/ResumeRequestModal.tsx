'use client';

import { useState, type FormEvent } from 'react';
import { Button, Modal, TelemetryBadge } from '@/components/ui';
import type { Messages } from '@/data/messages';
import { isValidEmailAddress, sanitizeSingleLineText } from '@/lib/validation';
import type { SupportedLocale } from '@/types/project';
import type {
  ResumeDeliveryMode,
  ResumeRequestApiResponse,
  ResumeRequestStatus,
  ResumeStatusApiResponse,
  ResumeVerifyApiResponse,
} from '@/types/resume-request';
import { EmailVerificationForm } from './EmailVerificationForm';

export interface ResumeRequestModalProps {
  open: boolean;
  onClose: () => void;
  messages: Messages['executiveBriefModal'];
  locale?: SupportedLocale;
}

type ModalWorkflowStep = 'request' | 'verify' | 'confirmed';

export function ResumeRequestModal({
  open,
  onClose,
  messages,
  locale = 'en',
}: ResumeRequestModalProps) {
  const [step, setStep] = useState<ModalWorkflowStep>('request');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
  }>({});
  const [requestError, setRequestError] = useState<string | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [isResendingCode, setIsResendingCode] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);

  const [requestId, setRequestId] = useState<string>('');
  const [statusToken, setStatusToken] = useState<string>('');
  const [deliveryStatus, setDeliveryStatus] =
    useState<ResumeRequestStatus>('PENDING_VERIFICATION');
  const [deliveryMode, setDeliveryMode] =
    useState<ResumeDeliveryMode>('mock');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [mockOtpPreview, setMockOtpPreview] = useState<string | undefined>(
    undefined,
  );

  const resetWorkflow = () => {
    setStep('request');
    setFieldErrors({});
    setRequestError(null);
    setVerifyError(null);
    setIsSubmittingRequest(false);
    setIsVerifyingCode(false);
    setIsResendingCode(false);
    setIsCheckingStatus(false);
    setRequestId('');
    setStatusToken('');
    setDeliveryStatus('PENDING_VERIFICATION');
    setStatusMessage('');
    setMockOtpPreview(undefined);
  };

  const handleClose = () => {
    resetWorkflow();
    onClose();
  };

  const validateClientFields = (): boolean => {
    const cleanName = sanitizeSingleLineText(fullName, 120);
    const cleanEmail = email.trim();
    const nextErrors: { fullName?: string; email?: string } = {};

    if (!cleanName) {
      nextErrors.fullName = messages.validation.nameRequired;
    } else if (cleanName.length < 2) {
      nextErrors.fullName = messages.validation.nameTooShort;
    }

    if (!cleanEmail) {
      nextErrors.email = messages.validation.emailRequired;
    } else if (!isValidEmailAddress(cleanEmail)) {
      nextErrors.email = messages.validation.emailInvalid;
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleRequestSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRequestError(null);

    if (!validateClientFields()) {
      return;
    }

    setIsSubmittingRequest(true);
    try {
      const response = await fetch('/api/resume/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: sanitizeSingleLineText(fullName, 120),
          email: email.trim(),
          locale,
          honeypot,
        }),
      });

      const data = (await response.json()) as ResumeRequestApiResponse;
      setDeliveryMode(data.deliveryMode);

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors({
            fullName: data.fieldErrors.name,
            email: data.fieldErrors.email,
          });
        }
        setRequestError(data.message);
        return;
      }

      setRequestId(data.requestId || '');
      setStatusToken(data.statusToken || '');
      setDeliveryStatus(data.status || 'PENDING_VERIFICATION');
      setStatusMessage(data.message || messages.states.success);
      setMockOtpPreview(data.mockVerificationCodePreview);

      if (
        data.code === 'DUPLICATE_REQUEST_HANDLED' &&
        (data.status === 'VERIFIED' ||
          data.status === 'QUEUED' ||
          data.status === 'SENT')
      ) {
        setStep('confirmed');
      } else {
        setStep('verify');
      }
    } catch {
      setRequestError(
        locale === 'ms'
          ? 'Ralat rangkaian semasa menghantar permintaan. Sila cuba lagi.'
          : 'Network error while submitting request. Please try again.',
      );
    } finally {
      setIsSubmittingRequest(false);
    }
  };

  const handleVerifyToken = async (token: string) => {
    setVerifyError(null);
    setIsVerifyingCode(true);

    try {
      const response = await fetch('/api/resume/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          requestId,
          token,
          locale,
        }),
      });

      const data = (await response.json()) as ResumeVerifyApiResponse;
      setDeliveryMode(data.deliveryMode);

      if (!response.ok || !data.ok) {
        if (data.status) {
          setDeliveryStatus(data.status);
        }
        setVerifyError(data.message);
        return;
      }

      setDeliveryStatus(data.status || 'QUEUED');
      setStatusMessage(data.message);
      setStep('confirmed');
    } catch {
      setVerifyError(
        locale === 'ms'
          ? 'Ralat rangkaian semasa mengesahkan kod. Sila cuba lagi.'
          : 'Network error while verifying code. Please try again.',
      );
    } finally {
      setIsVerifyingCode(false);
    }
  };

  const handleResendCode = async () => {
    setVerifyError(null);
    setIsResendingCode(true);

    try {
      const response = await fetch('/api/resume/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: sanitizeSingleLineText(fullName, 120),
          email: email.trim(),
          locale,
          resendRequestId: requestId,
        }),
      });

      const data = (await response.json()) as ResumeRequestApiResponse;
      if (!response.ok || !data.ok) {
        setVerifyError(data.message);
        return;
      }

      setRequestId(data.requestId || requestId);
      if (data.statusToken) {
        setStatusToken(data.statusToken);
      }
      setDeliveryStatus(data.status || 'PENDING_VERIFICATION');
      setStatusMessage(data.message || messages.states.success);
      setMockOtpPreview(data.mockVerificationCodePreview);
    } catch {
      setVerifyError(
        locale === 'ms'
          ? 'Gagal menghantar semula kod pengesahan.'
          : 'Failed to resend verification code.',
      );
    } finally {
      setIsResendingCode(false);
    }
  };

  const handleRefreshStatus = async () => {
    if (!requestId || !statusToken) return;
    setIsCheckingStatus(true);
    try {
      const response = await fetch(
        `/api/resume/status?requestId=${encodeURIComponent(requestId)}&locale=${encodeURIComponent(locale)}`,
        {
          method: 'GET',
          headers: {
            'x-resume-status-token': statusToken,
          },
        },
      );
      const data = (await response.json()) as ResumeStatusApiResponse;
      if (response.ok && data.ok && data.status) {
        setDeliveryStatus(data.status);
        setDeliveryMode(data.deliveryMode);
      }
    } finally {
      setIsCheckingStatus(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={messages.title}
      description={messages.description}
      closeLabel={messages.closeLabel}
      size="md"
    >
      {step === 'request' ? (
        <form onSubmit={handleRequestSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="executive-brief-name"
              className="block font-mono text-xs font-medium tracking-wide text-[var(--text-primary)]"
            >
              {messages.fullNameLabel}
            </label>
            <input
              id="executive-brief-name"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                if (fieldErrors.fullName) {
                  setFieldErrors((prev) => ({ ...prev, fullName: undefined }));
                }
              }}
              placeholder={messages.fullNamePlaceholder}
              aria-invalid={fieldErrors.fullName ? true : undefined}
              aria-describedby={
                fieldErrors.fullName ? 'executive-brief-name-error' : undefined
              }
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
            />
            {fieldErrors.fullName ? (
              <p
                id="executive-brief-name-error"
                role="alert"
                className="text-xs text-[var(--status-blocked)]"
              >
                {fieldErrors.fullName}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="executive-brief-email"
              className="block font-mono text-xs font-medium tracking-wide text-[var(--text-primary)]"
            >
              {messages.emailLabel}
            </label>
            <input
              id="executive-brief-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder={messages.emailPlaceholder}
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={
                fieldErrors.email ? 'executive-brief-email-error' : undefined
              }
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
            />
            {fieldErrors.email ? (
              <p
                id="executive-brief-email-error"
                role="alert"
                className="text-xs text-[var(--status-blocked)]"
              >
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          {/* Bot-mitigation honeypot field (hidden from assistive tech and visual layout) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="executive-brief-company-website">
              {messages.honeypotLabel}
            </label>
            <input
              id="executive-brief-company-website"
              name="company_website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>

          {requestError ? (
            <div
              role="alert"
              className="rounded-[var(--radius-sm)] border border-[var(--status-blocked)]/50 bg-[var(--bg-obsidian)] px-3 py-2 text-xs text-[var(--status-blocked)]"
            >
              {requestError}
            </div>
          ) : null}

          <div
            aria-live="polite"
            className="space-y-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            <p>{messages.states.previewNotice}</p>
            <p className="text-[11px] text-[var(--text-muted)]">
              {messages.privacyNotice}
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={handleClose}
              disabled={isSubmittingRequest}
            >
              {messages.closeLabel}
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmittingRequest}
            >
              {isSubmittingRequest
                ? messages.submittingButton
                : messages.submitButton}
            </Button>
          </div>
        </form>
      ) : null}

      {step === 'verify' ? (
        <EmailVerificationForm
          requestId={requestId}
          messages={messages}
          statusMessage={statusMessage}
          mockOtpPreview={mockOtpPreview}
          isVerifying={isVerifyingCode}
          isResending={isResendingCode}
          errorMessage={verifyError}
          onVerify={handleVerifyToken}
          onResend={handleResendCode}
          onBackToEdit={() => {
            setVerifyError(null);
            setStep('request');
          }}
        />
      ) : null}

      {step === 'confirmed' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <TelemetryBadge variant="operational">
              {messages.confirmedStep.stepBadge}
            </TelemetryBadge>
            <TelemetryBadge
              variant={deliveryMode === 'configured' ? 'operational' : 'gold'}
            >
              {deliveryMode === 'configured'
                ? messages.confirmedStep.deliveryModeLive
                : messages.confirmedStep.deliveryModeMock}
            </TelemetryBadge>
          </div>

          <div
            aria-live="polite"
            className="space-y-2 rounded-[var(--radius-sm)] border border-[var(--status-operational)]/45 bg-[var(--bg-surface)] p-4"
          >
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {messages.confirmedStep.heading}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--status-operational)]">
              {statusMessage || messages.states.success}
            </p>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {messages.confirmedStep.slaNotice}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-obsidian)] p-3 font-mono text-xs">
            <div>
              <span className="block text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                {messages.confirmedStep.requestIdLabel}
              </span>
              <span className="mt-0.5 block truncate text-[var(--text-primary)]">
                {requestId}
              </span>
            </div>
            <div>
              <span className="block text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                {messages.confirmedStep.deliveryStatusLabel}
              </span>
              <span className="mt-0.5 block font-semibold text-[var(--accent-gold)]">
                {messages.confirmedStep.statusValues[deliveryStatus]}
              </span>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            {messages.privacyNotice}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              {statusToken ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleRefreshStatus()}
                  disabled={isCheckingStatus}
                >
                  {messages.confirmedStep.refreshStatusButton}
                </Button>
              ) : null}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetWorkflow}
              >
                {messages.confirmedStep.newRequestButton}
              </Button>
            </div>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleClose}
            >
              {messages.closeLabel}
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
