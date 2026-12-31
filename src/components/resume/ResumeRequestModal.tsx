"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button, Modal, TelemetryBadge, buttonVariants } from "@/components/ui";
import type { Messages } from "@/data/messages";
import { buildWhatsAppUrl } from "@/data/site-config";
import { isValidEmailAddress, sanitizeSingleLineText } from "@/lib/validation";
import type { SupportedLocale } from "@/types/project";

export interface ResumeRequestModalProps {
  open: boolean;
  onClose: () => void;
  messages: Messages["executiveBriefModal"];
  locale?: SupportedLocale;
}

type ModalWorkflowStep = "request" | "whatsapp";

export function ResumeRequestModal({
  open,
  onClose,
  messages,
  locale = "en",
}: ResumeRequestModalProps) {
  const router = useRouter();
  const [step, setStep] = useState<ModalWorkflowStep>("request");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
  }>({});

  const cleanName = sanitizeSingleLineText(fullName, 120);
  const cleanEmail = email.trim();

  const resetWorkflow = () => {
    setStep("request");
    setFullName("");
    setEmail("");
    setFieldErrors({});
  };

  const handleClose = () => {
    resetWorkflow();
    onClose();
  };

  const validateClientFields = (): boolean => {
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

  const handleRequestSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateClientFields()) {
      return;
    }
    setStep("whatsapp");
  };

  const whatsappMessage = messages.whatsappStep.prefilledMessage
    .replace(/\{name\}/g, () => cleanName)
    .replace(/\{email\}/g, () => cleanEmail);
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleWhatsAppContinue = () => {
    // Let the browser open the new WhatsApp tab before resetting and closing.
    window.setTimeout(() => {
      resetWorkflow();
      onClose();
    }, 0);
  };

  const handleReturnHome = () => {
    resetWorkflow();
    onClose();
    router.push(`/${locale}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      {step === "request" ? (
        <form onSubmit={handleRequestSubmit} noValidate className="space-y-4">
          <div>
            <TelemetryBadge variant="gold">
              {messages.detailsStepBadge}
            </TelemetryBadge>
          </div>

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
                fieldErrors.fullName ? "executive-brief-name-error" : undefined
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
                fieldErrors.email ? "executive-brief-email-error" : undefined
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

          <div
            aria-live="polite"
            className="space-y-1.5 rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            <p>{messages.states.handoffNotice}</p>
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
            >
              {messages.closeLabel}
            </Button>
            <Button type="submit" variant="primary" size="md">
              {messages.submitButton}
            </Button>
          </div>
        </form>
      ) : null}

      {step === "whatsapp" ? (
        <div aria-live="polite" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <TelemetryBadge variant="gold">
              {messages.whatsappStep.stepBadge}
            </TelemetryBadge>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-emerald-400 uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400"
              />
              WhatsApp
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[var(--radius-md)] border border-emerald-500/30 bg-[var(--bg-obsidian)] p-4 sm:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl"
            />
            <div className="relative flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-400">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.435 5.172L2 22l4.969-1.408A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                </svg>
              </span>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                  {messages.whatsappStep.heading}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {messages.whatsappStep.body}
                </p>
                <p className="text-xs leading-relaxed font-medium text-[var(--accent-gold)] sm:text-sm">
                  {messages.whatsappStep.question}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[var(--radius-sm)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
            <p className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)] uppercase">
              {messages.whatsappStep.detailsHeading}
            </p>
            <dl className="mt-2 grid gap-2 sm:grid-cols-2">
              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  {messages.whatsappStep.nameLabel}
                </dt>
                <dd className="mt-0.5 truncate text-sm text-[var(--text-primary)]">
                  {cleanName}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                  {messages.whatsappStep.emailLabel}
                </dt>
                <dd className="mt-0.5 truncate text-sm text-[var(--text-primary)]">
                  {cleanEmail}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={handleReturnHome}
              className="min-h-11 w-full sm:w-auto"
            >
              {messages.whatsappStep.declineButton}
            </Button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppContinue}
              className={buttonVariants({
                variant: "primary",
                size: "lg",
                className: "min-h-11 w-full text-center sm:w-auto",
              })}
            >
              {messages.whatsappStep.agreeButton}
            </a>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            {messages.privacyNotice}
          </p>
        </div>
      ) : null}
    </Modal>
  );
}
