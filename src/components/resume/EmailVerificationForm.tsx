"use client";

import { useState, type FormEvent } from "react";
import { Button, TelemetryBadge } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { isValidVerificationTokenFormat } from "@/lib/validation";

export interface EmailVerificationFormProps {
  requestId: string;
  messages: Messages["executiveBriefModal"];
  statusMessage: string;
  mockOtpPreview?: string;
  isVerifying: boolean;
  isResending: boolean;
  errorMessage: string | null;
  onVerify: (token: string) => Promise<void> | void;
  onResend: () => Promise<void> | void;
  onBackToEdit: () => void;
}

export function EmailVerificationForm({
  requestId,
  messages,
  statusMessage,
  mockOtpPreview,
  isVerifying,
  isResending,
  errorMessage,
  onVerify,
  onResend,
  onBackToEdit,
}: EmailVerificationFormProps) {
  const [token, setToken] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = token.trim();
    if (!cleaned) {
      setLocalError(messages.validation.codeRequired);
      return;
    }
    if (!isValidVerificationTokenFormat(cleaned)) {
      setLocalError(messages.validation.codeInvalid);
      return;
    }
    setLocalError(null);
    await onVerify(cleaned);
  };

  const activeError = localError || errorMessage;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <TelemetryBadge variant="gold">
          {messages.verificationStep.stepBadge}
        </TelemetryBadge>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          ID: {requestId}
        </span>
      </div>

      <div
        aria-live="polite"
        className="rounded-[var(--radius-sm)] border border-[var(--status-operational)]/40 bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--status-operational)]"
      >
        {statusMessage || messages.states.success}
      </div>

      {mockOtpPreview ? (
        <div className="space-y-1.5 rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/45 bg-[var(--bg-obsidian)] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-gold)]">
              {messages.verificationStep.mockPreviewLabel}{" "}
              <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-xs text-[var(--text-primary)]">
                {mockOtpPreview}
              </code>
            </span>
            <button
              type="button"
              onClick={() => {
                setToken(mockOtpPreview);
                setLocalError(null);
              }}
              className="cursor-pointer rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
            >
              {messages.verificationStep.useCodeButton}
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            {messages.verificationStep.mockPreviewDisclaimer}
          </p>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="executive-brief-otp-code"
          className="block font-mono text-xs font-medium tracking-wide text-[var(--text-primary)]"
        >
          {messages.verificationStep.codeLabel}
        </label>
        <input
          id="executive-brief-otp-code"
          name="verificationCode"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={64}
          required
          value={token}
          onChange={(event) => {
            setToken(event.target.value);
            if (localError) setLocalError(null);
          }}
          placeholder={messages.verificationStep.codePlaceholder}
          aria-invalid={activeError ? true : undefined}
          aria-describedby={
            activeError ? "executive-brief-otp-error" : undefined
          }
          className="w-full rounded-[var(--radius-sm)] border border-[var(--border-active)] bg-[var(--bg-obsidian)] px-3 py-2 font-mono text-sm tracking-widest text-[var(--text-primary)] placeholder:tracking-normal placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
        />
        {activeError ? (
          <p
            id="executive-brief-otp-error"
            role="alert"
            className="text-xs text-[var(--status-blocked)]"
          >
            {activeError}
          </p>
        ) : null}
      </div>

      <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
        {messages.identityBoundaryNote}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBackToEdit}
            disabled={isVerifying || isResending}
          >
            {messages.verificationStep.backToEditButton}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => void onResend()}
            disabled={isVerifying || isResending}
          >
            {isResending
              ? messages.verificationStep.resendingButton
              : messages.verificationStep.resendButton}
          </Button>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isVerifying || isResending}
        >
          {isVerifying
            ? messages.verificationStep.verifyingButton
            : messages.verificationStep.verifyButton}
        </Button>
      </div>
    </form>
  );
}
